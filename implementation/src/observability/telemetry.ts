
type EventPayload=Record<string, unknown>;
const startTimes=new Map<string,number>();
export const telemetry={
 log(level:"debug"|"info"|"warn"|"error",message:string,meta:EventPayload={}){if(__DEV__)console[level==="debug"?"log":level](`[${level}] ${message}`,meta);},
 event(name:string,payload:EventPayload={}){if(__DEV__)console.log(`[event] ${name}`,payload);},
 screenStart(name:string){startTimes.set(name,Date.now());},
 screenEnd(name:string){const start=startTimes.get(name);if(start)telemetry.event("screen_load",{screen:name,durationMs:Date.now()-start});startTimes.delete(name);},
 api(name:string,durationMs:number,ok:boolean){telemetry.event("api_performance",{name,durationMs,ok});},
 error(error:unknown,context:string){telemetry.log("error",context,{error:String(error)});}
};
