
import { telemetry } from "@/observability/telemetry";

export type NotificationPayload={chatId?:string;title:string;body:string;silent?:boolean;groupId?:string};
export async function requestNotificationPermission(){telemetry.event("notification_permission_requested"); return true;}
export function buildNotification(payload:NotificationPayload){return {channelId:payload.silent?"silent":"messages",title:payload.title,body:payload.body,data:{chatId:payload.chatId,groupId:payload.groupId}};}
export async function handleNotificationAction(action:"reply"|"read"|"mute",data:Record<string,unknown>){telemetry.event("notification_action",{action,...data});}
