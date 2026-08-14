export interface Chat {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: number;
  unreadCount: number;
  muted: boolean;
  pinned: boolean;
  archived: boolean;
  online: boolean;
  verified: boolean;
  isGroup: boolean;
  status: "sent" | "delivered" | "read" | "typing" | "none";
  isLastMessageMine: boolean;
}

export type MessageStatus = "sent" | "delivered" | "read" | "failed";
export type MessageType = "text" | "image" | "voice" | "video" | "document" | "audio";

export interface Message {
  id: string;
  chatId: string;
  type: MessageType;
  text?: string;
  imageUri?: string;
  mediaUri?: string;
  fileName?: string;
  fileSize?: number;
  mimeType?: string;
  uploadProgress?: number;
  uploadState?: "queued" | "uploading" | "sent" | "failed";
  voiceDurationSec?: number;
  reactions?: Record<string, string[]>;
  senderId: string;
  senderName: string;
  isOutgoing: boolean;
  timestamp: number;
  status: MessageStatus;
  replyToId?: string | null;
  starred: boolean;
  deleted?: boolean;
  deletedForEveryone?: boolean;
  deleted?: boolean;
}

export interface Contact {
  id: string;
  name: string;
  avatar: string;
  about: string;
  online: boolean;
}

export type RootStackParamList = {
  MainTabs: undefined;
  Chat: { chatId: string; messageId?: string; highlight?: boolean };
  Contacts: undefined;
  Archived: undefined;
  ChatInfo: { chatId: string };
  MediaViewer: { uri: string; kind: "image" | "video"; name?: string };
  Forward: { messageIds: string[]; chatId: string };
  StarredMessages: undefined;
  ChatSearch: { chatId: string };
  Call: { contactId: string; contactName: string; contactAvatar: string; kind: "voice" | "video"; incoming?: boolean };
  CallHistory: undefined;
  NotificationSettings: undefined;
  Storage: undefined;
  Settings: undefined;
  CapstoneDashboard: undefined;
  Devices: undefined;
  Collaboration: undefined;
  AIWorkspace: undefined;
  AdminDashboard: undefined;
  AdvancedSearch: undefined;
  FileManagement: undefined;
  SecurityCompliance: undefined;
  Accessibility: undefined;
  AnalyticsDashboard: undefined;
  EnterpriseProfile: undefined;
  EnterpriseGroups: undefined;
  EnterprisePrivacy: undefined;
  BackupSync: undefined;
  CoreFeatures: undefined;
  Status: undefined;
  CreateStatus: undefined;
  StatusViewer: { ids: string[] };
  StatusPrivacy: undefined;
  Channel: { channelId: string };
  ChannelInfo: { channelId: string };
  CreateChannel: undefined;
  ChannelAdmin: { channelId: string };
  BroadcastList: undefined;
  ChannelSearch: undefined;
  GlobalSearch: undefined;
  MessageSearch: undefined;
  MediaSearch: undefined;
  SearchResults: { resultId?: string; chatId?: string; messageId?: string };
  MessageManagement: { chatId?: string };
};

export type MainTabParamList = {
  Chats: undefined;
  Updates: undefined;
  Communities: undefined;
  Calls: undefined;
};
