import { emitChannelEvent } from "@/sockets/updatesSocket";

export type MessageAction = "copy" | "forward" | "star" | "delete" | "share" | "delete_for_me" | "delete_for_everyone";

export function syncMessageAction(action: MessageAction, messageIds: string[]) {
  const event = action === "delete_for_everyone"
    ? "message:deleted"
    : action === "star"
      ? "message:starred"
      : "message:updated";
  return emitChannelEvent(event, { action, messageIds });
}
