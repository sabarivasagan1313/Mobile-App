
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { StatusItem, StatusPrivacyConfig, StatusReaction, StatusReply, StatusViewer } from "../types/status.types";

const KEY = "status-store-v1";

interface StatusState {
  statuses: StatusItem[];
  privacy: StatusPrivacyConfig;
  hydrate: () => Promise<void>;
  addStatus: (status: StatusItem) => void;
  updateUpload: (id: string, progress: number, state?: StatusItem["uploadState"]) => void;
  markViewed: (id: string, viewer: StatusViewer) => void;
  deleteStatus: (id: string) => void;
  react: (id: string, emoji: string, userId: string) => void;
  reply: (reply: StatusReply) => void;
  setPrivacy: (privacy: StatusPrivacyConfig) => void;
  purgeExpired: () => void;
}

const persist = (statuses: StatusItem[], privacy: StatusPrivacyConfig) =>
  AsyncStorage.setItem(KEY, JSON.stringify({ statuses, privacy }));

export const useStatusStore = create<StatusState>((set, get) => ({
  statuses: [],
  privacy: { mode: "contacts", contactIds: [] },

  hydrate: async () => {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      set({
        statuses: parsed.statuses ?? [],
        privacy: parsed.privacy ?? { mode: "contacts", contactIds: [] },
      });
      get().purgeExpired();
    } catch {
      // Corrupt local cache is ignored; the feed can be rebuilt from the API.
    }
  },

  addStatus: (status) => {
    const statuses = [status, ...get().statuses.filter((s) => s.id !== status.id)];
    set({ statuses }); void persist(statuses, get().privacy);
  },

  updateUpload: (id, progress, state) => {
    const statuses = get().statuses.map((s) =>
      s.id === id ? { ...s, uploadProgress: progress, ...(state ? { uploadState: state } : {}) } : s,
    );
    set({ statuses }); void persist(statuses, get().privacy);
  },

  markViewed: (id, viewer) => {
    const statuses = get().statuses.map((s) =>
      s.id === id
        ? { ...s, viewed: true, viewers: [...s.viewers.filter((v) => v.userId !== viewer.userId), viewer] }
        : s,
    );
    set({ statuses }); void persist(statuses, get().privacy);
  },

  deleteStatus: (id) => {
    const statuses = get().statuses.filter((s) => s.id !== id);
    set({ statuses }); void persist(statuses, get().privacy);
  },

  react: (id, emoji, userId) => {
    const statuses = get().statuses.map((s) => {
      if (s.id !== id) return s;
      const reactions: StatusReaction[] = s.reactions.map((r) => ({
        ...r,
        userIds: r.userIds.filter((u) => u !== userId),
      })).filter((r) => r.userIds.length);
      const existing = reactions.find((r) => r.emoji === emoji);
      if (existing) existing.userIds.push(userId);
      else reactions.push({ emoji, userIds: [userId] });
      return { ...s, reactions };
    });
    set({ statuses }); void persist(statuses, get().privacy);
  },

  reply: (reply) => {
    const statuses = get().statuses.map((s) =>
      s.id === reply.statusId ? { ...s, replies: [...s.replies, reply] } : s,
    );
    set({ statuses }); void persist(statuses, get().privacy);
  },

  setPrivacy: (privacy) => {
    set({ privacy }); void persist(get().statuses, privacy);
  },

  purgeExpired: () => {
    const now = Date.now();
    const statuses = get().statuses.filter((s) => s.expiresAt > now);
    if (statuses.length !== get().statuses.length) {
      set({ statuses }); void persist(statuses, get().privacy);
    }
  },
}));
