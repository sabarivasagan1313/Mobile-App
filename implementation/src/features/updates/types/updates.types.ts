export type ChannelUpdateType = "text" | "image" | "video" | "link";

export interface Channel {
  id: string;
  name: string;
  username: string;
  description: string;
  avatar: string;
  verified: boolean;
  latestUpdate?: string;
  latestUpdateAt?: number;
  unreadCount: number;
  followers: number;
  isFollowing: boolean;
  isMuted: boolean;
  isAdmin: boolean;
  adminIds: string[];
  inviteOnly?: boolean;
}

export interface ChannelUpdate {
  id: string;
  channelId: string;
  type: ChannelUpdateType;
  text?: string;
  mediaUri?: string;
  link?: string;
  linkTitle?: string;
  timestamp: number;
  reactions: Record<string, number>;
  forwarded?: boolean;
  reported?: boolean;
}

export interface BroadcastList {
  id: string;
  name: string;
  contactIds: string[];
  updatedAt: number;
  lastMessage?: string;
}

export type UpdatesStatus = "idle" | "loading" | "refreshing" | "error" | "loadingMore";

export interface SearchSuggestion {
  id: string;
  label: string;
  type: "channel" | "username" | "recent";
}

export interface ChannelNotification {
  id: string;
  type: "update" | "mention" | "broadcast" | "invite";
  title: string;
  body: string;
  channelId?: string;
  broadcastId?: string;
  read: boolean;
  createdAt: number;
}

export interface UpdatesState {
  channels: Channel[];
  broadcasts: BroadcastList[];
  followedChannelIds: string[];
  recentSearches: string[];
  status: UpdatesStatus;
  error?: string;
  page: number;
  hasMore: boolean;
  notifications: ChannelNotification[];
  badgeCount: number;
}
