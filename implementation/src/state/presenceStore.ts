import { create } from "zustand";

interface PresenceState {
  onlineUserIds: Record<string, boolean>;
  typingByChat: Record<string, string[]>; // chatId -> userIds currently typing

  setOnline: (userId: string, online: boolean) => void;
  setTyping: (chatId: string, userId: string, typing: boolean) => void;
  isOnline: (userId: string) => boolean;
  isTyping: (chatId: string) => boolean;
}

export const usePresenceStore = create<PresenceState>((set, get) => ({
  onlineUserIds: {},
  typingByChat: {},

  setOnline: (userId, online) =>
    set((s) => ({ onlineUserIds: { ...s.onlineUserIds, [userId]: online } })),

  setTyping: (chatId, userId, typing) =>
    set((s) => {
      const current = s.typingByChat[chatId] ?? [];
      const next = typing
        ? Array.from(new Set([...current, userId]))
        : current.filter((id) => id !== userId);
      return { typingByChat: { ...s.typingByChat, [chatId]: next } };
    }),

  isOnline: (userId) => !!get().onlineUserIds[userId],
  isTyping: (chatId) => (get().typingByChat[chatId] ?? []).length > 0,
}));
