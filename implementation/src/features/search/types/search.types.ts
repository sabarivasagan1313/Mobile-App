export type SearchFilter =
  | "all"
  | "messages"
  | "contacts"
  | "groups"
  | "channels"
  | "photos"
  | "videos"
  | "documents"
  | "links"
  | "audio"
  | "gifs"
  | "contactsMedia"
  | "location"
  | "polls";

export type DatePreset = "any" | "today" | "yesterday" | "last7" | "last30" | "custom";

export interface SearchResult {
  id: string;
  kind: SearchFilter;
  title: string;
  subtitle: string;
  chatId?: string;
  messageId?: string;
  senderId?: string;
  timestamp: number;
  mediaUri?: string;
  text?: string;
  deleted?: boolean;
  starred?: boolean;
}

export interface SearchQuery {
  q: string;
  filter: SearchFilter;
  filters: SearchFilter[];
  datePreset: DatePreset;
  from?: number;
  to?: number;
  senderId?: string;
  chatId?: string;
  page: number;
}

export interface ManagedMessage {
  id: string;
  chatId: string;
  senderName: string;
  text: string;
  timestamp: number;
  starred?: boolean;
  deleted?: boolean;
  deletedForEveryone?: boolean;
}
