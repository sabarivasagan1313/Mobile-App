
import NetInfo from "@react-native-community/netinfo";
import { offlineQueue, QueueOperation } from "@/database/offlineQueue";

export async function withRetry<T>(fn:()=>Promise<T>, options:{retries?:number;baseDelayMs?:number}={}) {
 const retries=options.retries??3, base=options.baseDelayMs??500; let last:unknown;
 for(let attempt=0;attempt<=retries;attempt++){try{return await fn()}catch(e){last=e;if(attempt<retries)await new Promise(r=>setTimeout(r,base*2**attempt));}}
 throw last;
}
export async function enqueueWhenOffline(type:string,payload:unknown){return offlineQueue.enqueue(type,payload);}
export function watchNetwork(onOnline:(online:boolean)=>void){return NetInfo.addEventListener(s=>onOnline(Boolean(s.isConnected)&&Boolean(s.isInternetReachable!==false)));}
export async function flushQueue(handler:(op:QueueOperation)=>Promise<void>){
 const state=await NetInfo.fetch(); if(!state.isConnected)return;
 for(const op of await offlineQueue.all()){try{await withRetry(()=>handler(op));await offlineQueue.remove(op.id)}catch{await offlineQueue.markAttempt(op.id)}}
}
