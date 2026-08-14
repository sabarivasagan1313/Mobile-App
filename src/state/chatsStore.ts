import { create } from "zustand";
import { chatCache } from "@/storage/cacheStorage";
import { RtChatSummary } from "@/types/realtime";

interface ChatsState {
  chats: RtChatSummary[];
  isLoaded: boolean;

  loadFromCache: () => Promise<void>;
  setChats: (chats: RtChatSummary[]) => Promise<void>;
  upsertFromMessage: (params: {
    chatId: string;
    messageId: string;
    text: string;
    at: number;
    incrementUnread: boolean;
  }) => Promise<void>;
  markRead: (chatId: string) => void;
  togglePin: (chatId: string) => void;
  toggleMute: (chatId: string) => void;
  toggleArchive: (chatId: string) => void;
  orderedChats: () => RtChatSummary[];
}

export const useChatsStore = create<ChatsState>((set, get) => ({
  chats: [],
  isLoaded: false,

  loadFromCache: async () => {
    const cached = await chatCache.load();
    set({ chats: cached, isLoaded: true });
  },

  setChats: async (chats) => {
    set({ chats, isLoaded: true });
    await chatCache.save(chats);
  },

  // Chat-list sync: latest message + unread count + reordering, driven by socket events.
  upsertFromMessage: async ({ chatId, messageId, text, at, incrementUnread }) => {
    const chats = get().chats;
    const idx = chats.findIndex((c) => c.id === chatId);
    let next: RtChatSummary[];
    if (idx === -1) {
      next = [
        {
          id: chatId,
          name: chatId,
          avatar: "",
          isGroup: false,
          lastMessageId: messageId,
          lastMessageText: text,
          lastMessageAt: at,
          unreadCount: incrementUnread ? 1 : 0,
          pinned: false,
          muted: false,
          archived: false,
        },
        ...chats,
      ];
    } else {
      next = [...chats];
      const existing = next[idx];
      next[idx] = {
        ...existing,
        lastMessageId: messageId,
        lastMessageText: text,
        lastMessageAt: at,
        unreadCount: incrementUnread ? existing.unreadCount + 1 : existing.unreadCount,
      };
    }
    set({ chats: next });
    await chatCache.save(next);
  },

  markRead: (chatId) => {
    const next = get().chats.map((c) => (c.id === chatId ? { ...c, unreadCount: 0 } : c));
    set({ chats: next });
    chatCache.save(next);
  },

  togglePin: (chatId) => {
    const next = get().chats.map((c) => (c.id === chatId ? { ...c, pinned: !c.pinned } : c));
    set({ chats: next });
    chatCache.save(next);
  },

  toggleMute: (chatId) => {
    const next = get().chats.map((c) => (c.id === chatId ? { ...c, muted: !c.muted } : c));
    set({ chats: next });
    chatCache.save(next);
  },

  toggleArchive: (chatId) => {
    const next = get().chats.map((c) => (c.id === chatId ? { ...c, archived: !c.archived } : c));
    set({ chats: next });
    chatCache.save(next);
  },

  // Ordering: pinned first, then most-recent activity — archived chats excluded.
  orderedChats: () => {
    return [...get().chats]
      .filter((c) => !c.archived)
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return b.lastMessageAt - a.lastMessageAt;
      });
  },
}));
