
import { flushQueue } from "@/services/reliabilityService";
import { telemetry } from "@/observability/telemetry";

let timer: ReturnType<typeof setInterval> | undefined;
export function startBackgroundSync(handler:(type:string,payload:unknown)=>Promise<void>) {
 stopBackgroundSync();
 const run=()=>void flushQueue(async op=>{await handler(op.type,op.payload);});
 void run();
 timer=setInterval(run,30_000);
 return stopBackgroundSync;
}
export function stopBackgroundSync(){if(timer){clearInterval(timer);timer=undefined;}}
export async function syncNow(handler:(type:string,payload:unknown)=>Promise<void>){try{await flushQueue(op=>handler(op.type,op.payload))}catch(e){telemetry.error(e,"background sync")}}
