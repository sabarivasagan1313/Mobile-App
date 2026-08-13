import { getSocket, isMockMode } from "./socketManager";
import { useSearchStore } from "@/features/search/state/searchStore";

const EVENTS = ["message:deleted", "message:starred", "message:updated", "search:indexed", "media:uploaded"] as const;

let attached = false;

export function startSearchSocket(): () => void {
  if (attached) return () => undefined;
  attached = true;

  if (isMockMode()) {
    return () => {
      attached = false;
    };
  }

  const socket = getSocket();
  const handlers = EVENTS.map((event) => {
    const handler = (payload: any) => useSearchStore.getState().applySocketEvent(event, payload);
    socket.on(event, handler);
    return [event, handler] as const;
  });

  return () => {
    handlers.forEach(([event, handler]) => socket.off(event, handler));
    attached = false;
  };
}
