import { create } from "zustand";
import { messageCache } from "@/storage/cacheStorage";
import { RtMessage, RtMessageStatus } from "@/types/realtime";

interface MessagesState {
  byChat: Record<string, RtMessage[]>;

  /** Load-cached-first: shows messages instantly from disk, then callers sync from network. */
  loadCached: (chatId: string) => Promise<RtMessage[]>;
  addOrUpdate: (chatId: string, message: RtMessage) => Promise<void>;
  syncIncoming: (chatId: string, messages: RtMessage[]) => Promise<void>;
  setStatus: (chatId: string, messageId: string, status: RtMessageStatus) => void;
  getMessages: (chatId: string) => RtMessage[];
}

export const useMessagesStore = create<MessagesState>((set, get) => ({
  byChat: {},

  loadCached: async (chatId) => {
    const cached = await messageCache.load(chatId);
    set((s) => ({ byChat: { ...s.byChat, [chatId]: cached } }));
    return cached;
  },

  // Used for: optimistic "sending" message + any single status/content update.
  addOrUpdate: async (chatId, message) => {
    const merged = await messageCache.replaceOne(chatId, message);
    set((s) => ({ byChat: { ...s.byChat, [chatId]: merged } }));
  },

  // Used after reconnect to merge a batch fetched/replayed from the server — dedup prevents doubles.
  syncIncoming: async (chatId, messages) => {
    const merged = await messageCache.merge(chatId, messages);
    set((s) => ({ byChat: { ...s.byChat, [chatId]: merged } }));
  },

  setStatus: (chatId, messageId, status) => {
    const current = get().byChat[chatId] ?? [];
    const next = current.map((m) => (m.id === messageId ? { ...m, status } : m));
    set((s) => ({ byChat: { ...s.byChat, [chatId]: next } }));
    messageCache.merge(chatId, next);
  },

  getMessages: (chatId) => get().byChat[chatId] ?? [],
}));
