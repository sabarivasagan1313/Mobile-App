
export type DeviceStatus = "active" | "trusted" | "revoked";
export interface EnterpriseDevice { id:string; name:string; platform:string; lastActive:number; status:DeviceStatus; current?:boolean; }
export interface EnterpriseTask { id:string; title:string; assignee:string; done:boolean; due:string; }
export interface SharedNote { id:string; title:string; body:string; updatedAt:number; }
export interface CalendarEvent { id:string; title:string; date:string; reminder:boolean; }
export interface EnterpriseGroup { id:string; name:string; members:number; admins:string[]; announcementOnly:boolean; }
export interface AuditEntry { id:string; action:string; actor:string; timestamp:number; }
export interface SearchFilter { type:string; value:string; }
