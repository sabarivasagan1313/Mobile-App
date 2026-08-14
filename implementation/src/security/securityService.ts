
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import { getOrCreateIdentity } from "@/encryption/e2eeService";

export const secureStore={get:(key:string)=>SecureStore.getItemAsync(key),set:(key:string,value:string)=>SecureStore.setItemAsync(key,value),remove:(key:string)=>SecureStore.deleteItemAsync(key)};
export async function getEncryptionIdentity(){return getOrCreateIdentity();}
export function securityCapabilities(){return {
 secureStorage:true,
 e2eeIdentity:true,
 screenshotProtection:Platform.OS==="android"||Platform.OS==="ios",
 rootJailbreakDetection:"native-build-required",
 sslPinning:"native-build-required",
 emulatorDetection:"native-build-required",
 tamperDetection:"native-build-required",
};}
