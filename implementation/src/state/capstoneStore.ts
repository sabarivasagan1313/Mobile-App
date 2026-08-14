
import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { EnterpriseDevice, EnterpriseTask, SharedNote, CalendarEvent, EnterpriseGroup, AuditEntry } from "@/features/capstone/types";

interface CapstoneState {
  devices: EnterpriseDevice[];
  tasks: EnterpriseTask[];
  notes: SharedNote[];
  events: CalendarEvent[];
  groups: EnterpriseGroup[];
  audit: AuditEntry[];
  privacy: Record<string, boolean>;
  settings: Record<string, boolean>;
  hydrate: () => Promise<void>;
  save: () => Promise<void>;
  revokeDevice: (id:string) => void;
  trustDevice: (id:string) => void;
  addTask: (title:string, assignee:string) => void;
  toggleTask: (id:string) => void;
  addNote: (title:string, body:string) => void;
  addEvent: (title:string, date:string) => void;
  togglePrivacy: (key:string) => void;
  toggleSetting: (key:string) => void;
  addGroup: (name:string) => void;
  addAudit: (action:string, actor?:string) => void;
}
const defaults: Pick<CapstoneState,"devices"|"tasks"|"notes"|"events"|"groups"|"audit"|"privacy"|"settings"> = {
 devices:[
  {id:"dev-current",name:"My Android",platform:"Android",lastActive:Date.now(),status:"trusted",current:true},
  {id:"dev-web",name:"Chrome Web",platform:"Web",lastActive:Date.now()-86400000,status:"trusted"},
  {id:"dev-ios",name:"iPhone",platform:"iOS",lastActive:Date.now()-3*86400000,status:"active"}
 ],
 tasks:[{id:"t1",title:"Review release checklist",assignee:"Priya",done:false,due:"Today"}],
 notes:[{id:"n1",title:"Project notes",body:"Shared workspace notes for this group.",updatedAt:Date.now()}],
 events:[{id:"e1",title:"Weekly team meeting",date:"Tomorrow · 10:00 AM",reminder:true}],
 groups:[{id:"g1",name:"Engineering",members:128,admins:["You"],announcementOnly:false},{id:"g2",name:"Company Announcements",members:512,admins:["You"],announcementOnly:true}],
 audit:[{id:"a1",action:"Signed in on Android",actor:"You",timestamp:Date.now()-3600000}],
 privacy:{lastSeen:true,online:true,profilePhoto:true,about:true,readReceipts:true,typing:true},
 settings:{highContrast:false,reducedMotion:false,screenReaderHints:true,wifiBackup:true,autoDownload:false}
};
export const useCapstoneStore=create<CapstoneState>((set,get)=>({
 ...defaults,
 hydrate:async()=>{try{const raw=await AsyncStorage.getItem("capstone-state"); if(raw){const p=JSON.parse(raw);set({...defaults,...p});}}catch{}},
 save:async()=>{const s=get(); await AsyncStorage.setItem("capstone-state",JSON.stringify({devices:s.devices,tasks:s.tasks,notes:s.notes,events:s.events,groups:s.groups,audit:s.audit,privacy:s.privacy,settings:s.settings}));},
 revokeDevice:id=>{set(s=>({devices:s.devices.map(d=>d.id===id?{...d,status:"revoked"}:d)}));get().addAudit(`Revoked device ${id}`);void get().save();},
 trustDevice:id=>{set(s=>({devices:s.devices.map(d=>d.id===id?{...d,status:"trusted"}:d)}));get().addAudit(`Trusted device ${id}`);void get().save();},
 addTask:(title,assignee)=>{set(s=>({tasks:[...s.tasks,{id:`t-${Date.now()}`,title,assignee,done:false,due:"Tomorrow"}]}));void get().save();},
 toggleTask:id=>{set(s=>({tasks:s.tasks.map(t=>t.id===id?{...t,done:!t.done}:t)}));void get().save();},
 addNote:(title,body)=>{set(s=>({notes:[...s.notes,{id:`n-${Date.now()}`,title,body,updatedAt:Date.now()}]}));void get().save();},
 addEvent:(title,date)=>{set(s=>({events:[...s.events,{id:`e-${Date.now()}`,title,date,reminder:true}]}));void get().save();},
 togglePrivacy:key=>{set(s=>({privacy:{...s.privacy,[key]:!s.privacy[key]}}));void get().save();},
 toggleSetting:key=>{set(s=>({settings:{...s.settings,[key]:!s.settings[key]}}));void get().save();},
 addGroup:name=>{set(s=>({groups:[...s.groups,{id:`g-${Date.now()}`,name,members:1,admins:["You"],announcementOnly:false}]}));get().addAudit(`Created group ${name}`);void get().save();},
 addAudit:(action,actor="You")=>{set(s=>({audit:[{id:`a-${Date.now()}`,action,actor,timestamp:Date.now()},...s.audit].slice(0,100)}));void get().save();}
}));
