
export type MediaKind = "image" | "video" | "document" | "audio";
export type UploadState = "queued" | "uploading" | "sent" | "failed";

export interface MediaAttachment {
  kind: MediaKind;
  uri: string;
  name?: string;
  mimeType?: string;
  size?: number;
  durationMs?: number;
  thumbnailUri?: string;
  progress?: number;
  uploadState?: UploadState;
}

export interface ReactionMap {
  [emoji: string]: string[];
}

export interface CallRecord {
  id: string;
  contactId: string;
  contactName: string;
  contactAvatar: string;
  direction: "incoming" | "outgoing" | "missed";
  kind: "voice" | "video";
  timestamp: number;
  durationSec: number;
}

export interface UploadJob {
  id: string;
  chatId: string;
  attachment: MediaAttachment;
  attempts: number;
  state: UploadState;
  progress: number;
}
