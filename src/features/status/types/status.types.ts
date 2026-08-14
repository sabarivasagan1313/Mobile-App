
export type StatusType = "text" | "image" | "video";
export type StatusPrivacy = "contacts" | "contacts_except" | "only_share";

export interface StatusPrivacyConfig {
  mode: StatusPrivacy;
  contactIds: string[];
}

export interface StatusReaction {
  emoji: string;
  userIds: string[];
}

export interface StatusReply {
  id: string;
  statusId: string;
  senderId: string;
  text?: string;
  mediaUri?: string;
  type: "text" | "image" | "voice";
  timestamp: number;
}

export interface StatusViewer {
  userId: string;
  userName: string;
  avatar?: string;
  viewedAt: number;
}

export interface StatusItem {
  id: string;
  ownerId: string;
  ownerName: string;
  ownerAvatar: string;
  type: StatusType;
  text?: string;
  mediaUri?: string;
  thumbnailUri?: string;
  background?: string;
  fontFamily?: string;
  textAlign?: "left" | "center" | "right";
  createdAt: number;
  expiresAt: number;
  viewed: boolean;
  viewers: StatusViewer[];
  reactions: StatusReaction[];
  replies: StatusReply[];
  uploadProgress: number;
  uploadState: "queued" | "uploading" | "ready" | "failed";
}
