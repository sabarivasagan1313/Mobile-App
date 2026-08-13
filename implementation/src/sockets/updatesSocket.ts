import { getSocket, isMockMode } from "./socketManager";
import { useUpdatesStore } from "@/features/updates/state/updatesStore";

const EVENTS = [
  "channel:created",
  "channel:updated",
  "channel:deleted",
  "channel:followed",
  "channel:unfollowed",
  "channel:update",
  "channel:reaction",
  "broadcast:message",
] as const;

let attached = false;
const seen = new Set<string>();

function dedupeKey(event: string, payload: any) {
  return `${event}:${payload?.id || payload?.updateId || ""}:${payload?.timestamp || ""}`;
}

export function startUpdatesSocket(): () => void {
  if (attached) return () => undefined;
  attached = true;

  if (isMockMode()) {
    // Simulate a live channel update after a short delay in mock mode
    const timer = setTimeout(() => {
      useUpdatesStore.getState().applySocketEvent("channel:update", {
        id: `live-${Date.now()}`,
        channelId: "channel-2",
        type: "text",
        text: "Live socket mock: new Tech Daily update arrived.",
        timestamp: Date.now(),
        reactions: {},
      });
    }, 12000);
    return () => {
      clearTimeout(timer);
      attached = false;
    };
  }

  const socket = getSocket();
  const handlers: Array<[string, (p: any) => void]> = EVENTS.map((event) => {
    const handler = (payload: any) => {
      const key = dedupeKey(event, payload);
      if (seen.has(key)) return;
      seen.add(key);
      if (seen.size > 300) {
        const first = seen.values().next().value;
        if (first) seen.delete(first);
      }
      useUpdatesStore.getState().applySocketEvent(event, payload);
    };
    socket.on(event, handler);
    return [event, handler];
  });

  return () => {
    handlers.forEach(([event, handler]) => socket.off(event, handler));
    attached = false;
  };
}
