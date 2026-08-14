
import * as nacl from "tweetnacl";
import * as SecureStore from "expo-secure-store";
import { Buffer } from "buffer";

const KEY="e2ee.identity.v1";
export interface IdentityKeyPair { publicKey:string; secretKey:string; }

function b64(bytes:Uint8Array){return Buffer.from(bytes).toString("base64")}
function bytes(value:string){return new Uint8Array(Buffer.from(value,"base64"))}

export async function getOrCreateIdentity():Promise<IdentityKeyPair>{
 const saved=await SecureStore.getItemAsync(KEY); if(saved)return JSON.parse(saved);
 const kp=nacl.box.keyPair(); const identity={publicKey:b64(kp.publicKey),secretKey:b64(kp.secretKey)};
 await SecureStore.setItemAsync(KEY,JSON.stringify(identity)); return identity;
}
export async function encryptForDevice(plaintext:string, recipientPublicKey:string){
 const eph=nacl.box.keyPair(); const nonce=nacl.randomBytes(nacl.box.nonceLength);
 const cipher=nacl.box(Buffer.from(plaintext),nonce,bytes(recipientPublicKey),eph.secretKey);
 return JSON.stringify({v:1,ephemeralPublicKey:b64(eph.publicKey),nonce:b64(nonce),ciphertext:b64(cipher)});
}
export async function decryptFromDevice(payload:string, senderPublicKey:string){
 const p=JSON.parse(payload); const identity=await getOrCreateIdentity();
 const plain=nacl.box.open(bytes(p.ciphertext),bytes(p.nonce),bytes(senderPublicKey),bytes(identity.secretKey));
 if(!plain)throw new Error("Unable to decrypt message.");
 return Buffer.from(plain).toString("utf8");
}
export async function rotateIdentity(){await SecureStore.deleteItemAsync(KEY);return getOrCreateIdentity();}
