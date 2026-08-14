
import { Platform } from "react-native";

export async function requestNotificationPermission(): Promise<boolean> {
  if (Platform.OS === "web") return typeof Notification !== "undefined" ? Notification.permission === "granted" : false;
  // FCM/Notifee native registration is intentionally isolated here.
  // Install/configure the native provider for real push delivery.
  return true;
}
export function buildDeepLink(chatId: string) { return `chatterly://chat/${encodeURIComponent(chatId)}`; }
