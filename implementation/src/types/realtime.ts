/**
 * Types for the Task-4 real-time messaging architecture.
 * Kept separate from `types/index.ts` (Task-3 UI types) so no original file
 * needs to change. `toUiMessageStatus` bridges the two where needed.
 */

export type RtMessageStatus = "sending" | "sent" | "delivered" | "seen" | "failed";

export interface AuthUser {
  id: string;
  phone: string;
  name: string;
  avatar: string;
  about: string;
}

export interface RtMessage {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  createdAt: number;
  status: RtMessageStatus;
}

export interface RtChatSummary {
  id: string;
  name: string;
  avatar: string;
  isGroup: boolean;
  lastMessageId: string | null;
  lastMessageText: string;
  lastMessageAt: number;
  unreadCount: number;
  pinned: boolean;
  muted: boolean;
  archived: boolean;
}

export interface ApiError {
  message: string;
  status?: number;
  code?: "NETWORK" | "TIMEOUT" | "AUTH" | "SERVER" | "UNKNOWN";
}

/** Maps the richer real-time status onto the Task-3 UI's narrower MessageStatus. */
export function toUiMessageStatus(status: RtMessageStatus): "sent" | "delivered" | "read" | "failed" {
  if (status === "sending") return "sent";
  if (status === "seen") return "read";
  if (status === "failed") return "failed";
  if (status === "delivered") return "delivered";
  return "sent";
}
