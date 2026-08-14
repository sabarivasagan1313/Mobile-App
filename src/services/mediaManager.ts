
import { File, Paths } from "expo-file-system";

export async function getMediaSize(uri:string){try{return new File(uri).size??0}catch{return 0}}
export async function deleteLocalMedia(uri:string){try{const file=new File(uri);if(file.exists)file.delete()}catch{/* best effort */}}
export function thumbnailCacheKey(uri:string){return `thumb:${encodeURIComponent(uri)}`;}
export function shouldAutoDelete(expiresAt:number){return expiresAt<=Date.now();}
export function compressionProfile(kind:"image"|"video"){return kind==="image"?{quality:.82,maxWidth:1920}:{maxDurationSec:60,targetBitrate:1_500_000};}
