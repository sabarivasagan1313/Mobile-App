import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import {
  BroadcastList,
  Channel,
  ChannelNotification,
  ChannelUpdate,
  UpdatesState,
} from "../types/updates.types";
import { channelService } from "../services/channelService";
import { broadcastService } from "../services/broadcastService";
import { ENV } from "@/config/env";

const CHANNELS_KEY = "@updates/channels";
const BROADCASTS_KEY = "@updates/broadcasts";
const SEARCH_KEY = "@updates/search-history";
const UPDATES_KEY = "@updates/channel-updates";
const NOTIF_KEY = "@updates/notifications";

const seedChannels: Channel[] = [
  {
    id: "channel-1",
    name: "Stackly Updates",
    username: "stackly",
    description: "Product updates, engineering news and announcements.",
    avatar: "https://i.pravatar.cc/150?img=12",
    verified: true,
    latestUpdate: "New collaboration features are now available.",
    latestUpdateAt: Date.now() - 12 * 60 * 1000,
    unreadCount: 3,
    followers: 12840,
    isFollowing: true,
    isMuted: false,
    isAdmin: true,
    adminIds: ["me"],
  },
  {
    id: "channel-2",
    name: "Tech Daily",
    username: "techdaily",
    description: "Daily technology news and useful developer tips.",
    avatar: "https://i.pravatar.cc/150?img=32",
    verified: true,
    latestUpdate: "React Native performance tips for large lists.",
    latestUpdateAt: Date.now() - 60 * 60 * 1000,
    unreadCount: 7,
    followers: 8920,
    isFollowing: false,
    isMuted: false,
    isAdmin: false,
    adminIds: [],
  },
  {
    id: "channel-3",
    name: "Design Community",
    username: "designcommunity",
    description: "UI/UX inspiration and community discussions.",
    avatar: "https://i.pravatar.cc/150?img=44",
    verified: false,
    latestUpdate: "New design resources shared today.",
    latestUpdateAt: Date.now() - 4 * 60 * 60 * 1000,
    unreadCount: 0,
    followers: 4350,
    isFollowing: false,
    isMuted: true,
    isAdmin: false,
    adminIds: [],
  },
  {
    id: "channel-4",
    name: "React Native Hub",
    username: "rnhub",
    description: "Expo, performance and architecture guides.",
    avatar: "https://i.pravatar.cc/150?img=20",
    verified: true,
    latestUpdate: "Expo SDK 54 migration checklist.",
    latestUpdateAt: Date.now() - 2 * 60 * 60 * 1000,
    unreadCount: 1,
    followers: 22100,
    isFollowing: true,
    isMuted: false,
    isAdmin: false,
    adminIds: [],
  },
];

const seedUpdates = (): Record<string, ChannelUpdate[]> => {
  const mk = (channelId: string, n: number): ChannelUpdate[] =>
    Array.from({ length: n }).map((_, i) => ({
      id: `${channelId}-u${i}`,
      channelId,
      type: i % 4 === 1 ? "image" : i % 4 === 2 ? "link" : "text",
      text:
        i % 4 === 2
          ? undefined
          : `Update #${i + 1} from channel — product notes and community highlights.`,
      mediaUri: i % 4 === 1 ? `https://picsum.photos/seed/${channelId}${i}/800/600` : undefined,
      link: i % 4 === 2 ? "https://example.com/article" : undefined,
      linkTitle: i % 4 === 2 ? "Read the full article" : undefined,
      timestamp: Date.now() - i * 45 * 60 * 1000,
      reactions: i % 3 === 0 ? { "👍": 12, "❤️": 4 } : {},
    }));
  return {
    "channel-1": mk("channel-1", 18),
    "channel-2": mk("channel-2", 12),
    "channel-3": mk("channel-3", 8),
    "channel-4": mk("channel-4", 10),
  };
};

const seedBroadcasts: BroadcastList[] = [
  {
    id: "broadcast-1",
    name: "Project Team",
    contactIds: ["1", "2", "3"],
    updatedAt: Date.now(),
    lastMessage: "Standup at 10am",
  },
];

async function persist(
  channels: Channel[],
  broadcasts: BroadcastList[],
  recentSearches: string[],
  updates: Record<string, ChannelUpdate[]>,
  notifications: ChannelNotification[],
) {
  await Promise.all([
    AsyncStorage.setItem(CHANNELS_KEY, JSON.stringify(channels)),
    AsyncStorage.setItem(BROADCASTS_KEY, JSON.stringify(broadcasts)),
    AsyncStorage.setItem(SEARCH_KEY, JSON.stringify(recentSearches)),
    AsyncStorage.setItem(UPDATES_KEY, JSON.stringify(updates)),
    AsyncStorage.setItem(NOTIF_KEY, JSON.stringify(notifications)),
  ]);
}

interface Store extends UpdatesState {
  updates: Record<string, ChannelUpdate[]>;
  updatePages: Record<string, { page: number; hasMore: boolean }>;
  initialize: () => Promise<void>;
  refresh: () => Promise<void>;
  loadMore: () => Promise<void>;
  follow: (id: string) => Promise<void>;
  unfollow: (id: string) => Promise<void>;
  toggleMute: (id: string) => Promise<void>;
  addSearch: (term: string) => Promise<void>;
  clearSearches: () => Promise<void>;
  createChannel: (input: Pick<Channel, "name" | "username" | "description" | "avatar">) => Promise<Channel>;
  updateChannel: (id: string, patch: Partial<Channel>) => Promise<void>;
  deleteChannel: (id: string) => Promise<void>;
  addAdmin: (channelId: string, userId: string) => Promise<void>;
  removeAdmin: (channelId: string, userId: string) => Promise<void>;
  publishUpdate: (
    channelId: string,
    input: Omit<ChannelUpdate, "id" | "channelId" | "timestamp" | "reactions">,
  ) => Promise<void>;
  loadChannelUpdates: (channelId: string, reset?: boolean) => Promise<void>;
  createBroadcast: (name: string, contactIds: string[]) => Promise<void>;
  updateBroadcast: (id: string, patch: Partial<BroadcastList>) => Promise<void>;
  deleteBroadcast: (id: string) => Promise<void>;
  sendBroadcastMessage: (id: string, text: string) => Promise<void>;
  markChannelRead: (id: string) => Promise<void>;
  reactToUpdate: (channelId: string, updateId: string, emoji: string) => void;
  reportUpdate: (channelId: string, updateId: string) => void;
  forwardUpdate: (channelId: string, updateId: string) => void;
  getUpdates: (channelId: string) => ChannelUpdate[];
  searchChannels: (q: string) => Channel[];
  pushNotification: (n: Omit<ChannelNotification, "id" | "read" | "createdAt">) => void;
  markNotificationsRead: () => void;
  applySocketEvent: (event: string, payload: any) => void;
}

export const useUpdatesStore = create<Store>((set, get) => ({
  channels: seedChannels,
  broadcasts: seedBroadcasts,
  followedChannelIds: seedChannels.filter((c) => c.isFollowing).map((c) => c.id),
  recentSearches: [],
  status: "idle",
  error: undefined,
  page: 1,
  hasMore: true,
  updates: seedUpdates(),
  updatePages: {},
  notifications: [],
  badgeCount: 0,

  initialize: async () => {
    set({ status: "loading", error: undefined });
    try {
      const [c, b, s, u, n] = await Promise.all([
        AsyncStorage.getItem(CHANNELS_KEY),
        AsyncStorage.getItem(BROADCASTS_KEY),
        AsyncStorage.getItem(SEARCH_KEY),
        AsyncStorage.getItem(UPDATES_KEY),
        AsyncStorage.getItem(NOTIF_KEY),
      ]);
      const channels = c ? JSON.parse(c) : seedChannels;
      const broadcasts = b ? JSON.parse(b) : seedBroadcasts;
      const recentSearches = s ? JSON.parse(s) : [];
      const updates = u ? JSON.parse(u) : seedUpdates();
      const notifications: ChannelNotification[] = n ? JSON.parse(n) : [];
      set({
        channels,
        broadcasts,
        recentSearches,
        updates,
        notifications,
        badgeCount: notifications.filter((x) => !x.read).length,
        followedChannelIds: channels.filter((x: Channel) => x.isFollowing).map((x: Channel) => x.id),
        status: "idle",
        page: 1,
        hasMore: channels.length >= 4,
      });

      // background refresh when API mode
      if (!ENV.USE_MOCK_API) {
        try {
          const res = await channelService.list(1);
          if (Array.isArray(res.data)) {
            set({ channels: res.data });
            const st = get();
            await persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
          }
        } catch {
          /* keep cache */
        }
      }
    } catch (e: any) {
      set({ status: "error", error: e?.message || "Failed to load updates" });
    }
  },

  refresh: async () => {
    set({ status: "refreshing", error: undefined });
    await new Promise((r) => setTimeout(r, 350));
    try {
      if (!ENV.USE_MOCK_API) {
        const res = await channelService.list(1);
        if (Array.isArray(res.data)) set({ channels: res.data, page: 1, hasMore: true });
      } else {
        set((s) => ({
          channels: [...s.channels].sort(
            (a, b) => (b.latestUpdateAt ?? 0) - (a.latestUpdateAt ?? 0),
          ),
          page: 1,
          hasMore: true,
        }));
      }
      const st = get();
      await persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
      set({ status: "idle" });
    } catch (e: any) {
      set({ status: "error", error: e?.message || "Refresh failed" });
    }
  },

  loadMore: async () => {
    const { hasMore, status, page } = get();
    if (!hasMore || status === "loadingMore" || status === "loading") return;
    set({ status: "loadingMore" });
    await new Promise((r) => setTimeout(r, 280));
    // mock: no more after page 2
    set({ page: page + 1, hasMore: page + 1 < 2, status: "idle" });
  },

  follow: async (id) => {
    set((s) => ({
      channels: s.channels.map((c) =>
        c.id === id ? { ...c, isFollowing: true, followers: c.followers + 1 } : c,
      ),
      followedChannelIds: s.followedChannelIds.includes(id)
        ? s.followedChannelIds
        : [...s.followedChannelIds, id],
    }));
    const st = get();
    await persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
    if (!ENV.USE_MOCK_API) {
      try {
        await channelService.follow(id);
      } catch {
        /* optimistic kept */
      }
    }
  },

  unfollow: async (id) => {
    set((s) => ({
      channels: s.channels.map((c) =>
        c.id === id
          ? { ...c, isFollowing: false, followers: Math.max(0, c.followers - 1) }
          : c,
      ),
      followedChannelIds: s.followedChannelIds.filter((x) => x !== id),
    }));
    const st = get();
    await persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
    if (!ENV.USE_MOCK_API) {
      try {
        await channelService.unfollow(id);
      } catch {
        /* optimistic */
      }
    }
  },

  toggleMute: async (id) => {
    set((s) => ({
      channels: s.channels.map((c) => (c.id === id ? { ...c, isMuted: !c.isMuted } : c)),
    }));
    const st = get();
    await persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
  },

  addSearch: async (term) => {
    const value = term.trim();
    if (!value) return;
    const recentSearches = [value, ...get().recentSearches.filter((x) => x.toLowerCase() !== value.toLowerCase())].slice(0, 12);
    set({ recentSearches });
    await AsyncStorage.setItem(SEARCH_KEY, JSON.stringify(recentSearches));
  },

  clearSearches: async () => {
    set({ recentSearches: [] });
    await AsyncStorage.removeItem(SEARCH_KEY);
  },

  createChannel: async (input) => {
    const channel: Channel = {
      id: `channel-${Date.now()}`,
      name: input.name,
      username: input.username.replace(/^@/, "").toLowerCase(),
      description: input.description,
      avatar: input.avatar || `https://i.pravatar.cc/150?u=${Date.now()}`,
      verified: false,
      latestUpdate: "Channel created",
      latestUpdateAt: Date.now(),
      unreadCount: 0,
      followers: 1,
      isFollowing: true,
      isMuted: false,
      isAdmin: true,
      adminIds: ["me"],
    };
    set((s) => ({
      channels: [channel, ...s.channels],
      followedChannelIds: [...s.followedChannelIds, channel.id],
      updates: { ...s.updates, [channel.id]: [] },
    }));
    const st = get();
    await persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
    if (!ENV.USE_MOCK_API) {
      try {
        await channelService.create(input);
      } catch {
        /* local kept */
      }
    }
    return channel;
  },

  updateChannel: async (id, patch) => {
    set((s) => ({
      channels: s.channels.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
    const st = get();
    await persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
    if (!ENV.USE_MOCK_API) {
      try {
        await channelService.update(id, patch);
      } catch {
        /* local */
      }
    }
  },

  deleteChannel: async (id) => {
    const ch = get().channels.find((c) => c.id === id);
    if (ch && !ch.isAdmin) throw new Error("Only admins can delete this channel");
    set((s) => {
      const updates = { ...s.updates };
      delete updates[id];
      return {
        channels: s.channels.filter((c) => c.id !== id),
        followedChannelIds: s.followedChannelIds.filter((x) => x !== id),
        updates,
      };
    });
    const st = get();
    await persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
    if (!ENV.USE_MOCK_API) {
      try {
        await channelService.remove(id);
      } catch {
        /* local */
      }
    }
  },

  addAdmin: async (channelId, userId) => {
    set((s) => ({
      channels: s.channels.map((c) =>
        c.id === channelId && c.isAdmin
          ? { ...c, adminIds: c.adminIds.includes(userId) ? c.adminIds : [...c.adminIds, userId] }
          : c,
      ),
    }));
    const st = get();
    await persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
  },

  removeAdmin: async (channelId, userId) => {
    if (userId === "me") return;
    set((s) => ({
      channels: s.channels.map((c) =>
        c.id === channelId && c.isAdmin
          ? { ...c, adminIds: c.adminIds.filter((x) => x !== userId) }
          : c,
      ),
    }));
    const st = get();
    await persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
  },

  publishUpdate: async (channelId, input) => {
    const ch = get().channels.find((c) => c.id === channelId);
    if (!ch?.isAdmin) throw new Error("Only channel admins can publish updates");
    const update: ChannelUpdate = {
      ...input,
      id: `update-${Date.now()}`,
      channelId,
      timestamp: Date.now(),
      reactions: {},
    };
    set((s) => ({
      updates: { ...s.updates, [channelId]: [update, ...(s.updates[channelId] ?? [])] },
      channels: s.channels.map((c) =>
        c.id === channelId
          ? {
              ...c,
              latestUpdate: input.text || input.linkTitle || "New update",
              latestUpdateAt: update.timestamp,
              unreadCount: 0,
            }
          : c,
      ),
    }));
    const st = get();
    await persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
    if (!ENV.USE_MOCK_API) {
      try {
        await channelService.publish(channelId, input as any);
      } catch {
        /* local */
      }
    }
  },

  loadChannelUpdates: async (channelId, reset = false) => {
    const pages = get().updatePages[channelId] ?? { page: 0, hasMore: true };
    if (!reset && !pages.hasMore) return;
    const nextPage = reset ? 1 : pages.page + 1;
    await new Promise((r) => setTimeout(r, 200));
    const all = get().updates[channelId] ?? [];
    const pageSize = 8;
    // already local; simulate pagination flags
    set((s) => ({
      updatePages: {
        ...s.updatePages,
        [channelId]: { page: nextPage, hasMore: all.length > nextPage * pageSize },
      },
    }));
  },

  createBroadcast: async (name, contactIds) => {
    const item: BroadcastList = {
      id: `broadcast-${Date.now()}`,
      name,
      contactIds,
      updatedAt: Date.now(),
    };
    set((s) => ({ broadcasts: [item, ...s.broadcasts] }));
    const st = get();
    await persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
    if (!ENV.USE_MOCK_API) {
      try {
        await broadcastService.create(name, contactIds);
      } catch {
        /* local */
      }
    }
  },

  updateBroadcast: async (id, patch) => {
    set((s) => ({
      broadcasts: s.broadcasts.map((b) =>
        b.id === id ? { ...b, ...patch, updatedAt: Date.now() } : b,
      ),
    }));
    const st = get();
    await persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
  },

  deleteBroadcast: async (id) => {
    set((s) => ({ broadcasts: s.broadcasts.filter((b) => b.id !== id) }));
    const st = get();
    await persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
    if (!ENV.USE_MOCK_API) {
      try {
        await broadcastService.remove(id);
      } catch {
        /* local */
      }
    }
  },

  sendBroadcastMessage: async (id, text) => {
    const value = text.trim();
    if (!value) return;
    set((s) => ({
      broadcasts: s.broadcasts.map((b) =>
        b.id === id ? { ...b, updatedAt: Date.now(), lastMessage: value } : b,
      ),
    }));
    get().pushNotification({
      type: "broadcast",
      title: "Broadcast sent",
      body: value,
      broadcastId: id,
    });
    const st = get();
    await persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
    if (!ENV.USE_MOCK_API) {
      try {
        await broadcastService.send(id, value);
      } catch {
        /* local */
      }
    }
  },

  markChannelRead: async (id) => {
    set((s) => ({
      channels: s.channels.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c)),
    }));
    const st = get();
    await persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
  },

  reactToUpdate: (channelId, updateId, emoji) => {
    set((s) => ({
      updates: {
        ...s.updates,
        [channelId]: (s.updates[channelId] ?? []).map((u) =>
          u.id === updateId
            ? { ...u, reactions: { ...u.reactions, [emoji]: (u.reactions[emoji] ?? 0) + 1 } }
            : u,
        ),
      },
    }));
    const st = get();
    void persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
  },

  reportUpdate: (channelId, updateId) => {
    set((s) => ({
      updates: {
        ...s.updates,
        [channelId]: (s.updates[channelId] ?? []).map((u) =>
          u.id === updateId ? { ...u, reported: true } : u,
        ),
      },
    }));
    const st = get();
    void persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
  },

  forwardUpdate: (channelId, updateId) => {
    set((s) => ({
      updates: {
        ...s.updates,
        [channelId]: (s.updates[channelId] ?? []).map((u) =>
          u.id === updateId ? { ...u, forwarded: true } : u,
        ),
      },
    }));
  },

  getUpdates: (channelId) => get().updates[channelId] ?? [],

  searchChannels: (q) => {
    const term = q.trim().toLowerCase();
    if (!term) return get().channels;
    return get().channels.filter(
      (c) =>
        c.name.toLowerCase().includes(term) ||
        c.username.toLowerCase().includes(term) ||
        c.description.toLowerCase().includes(term),
    );
  },

  pushNotification: (n) => {
    const item: ChannelNotification = {
      ...n,
      id: `n-${Date.now()}`,
      read: false,
      createdAt: Date.now(),
    };
    set((s) => ({
      notifications: [item, ...s.notifications].slice(0, 50),
      badgeCount: s.badgeCount + 1,
    }));
    const st = get();
    void persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
  },

  markNotificationsRead: () => {
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
      badgeCount: 0,
    }));
    const st = get();
    void persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
  },

  applySocketEvent: (event, payload) => {
    switch (event) {
      case "channel:created":
        if (payload?.id) {
          set((s) => ({
            channels: s.channels.some((c) => c.id === payload.id)
              ? s.channels
              : [{ ...payload, adminIds: payload.adminIds ?? [] }, ...s.channels],
          }));
        }
        break;
      case "channel:updated":
        if (payload?.id) {
          set((s) => ({
            channels: s.channels.map((c) => (c.id === payload.id ? { ...c, ...payload } : c)),
          }));
        }
        break;
      case "channel:deleted":
        if (payload?.id) {
          set((s) => ({ channels: s.channels.filter((c) => c.id !== payload.id) }));
        }
        break;
      case "channel:followed":
        if (payload?.id) void get().follow(payload.id);
        break;
      case "channel:unfollowed":
        if (payload?.id) void get().unfollow(payload.id);
        break;
      case "channel:update":
        if (payload?.channelId) {
          set((s) => ({
            updates: {
              ...s.updates,
              [payload.channelId]: [payload, ...(s.updates[payload.channelId] ?? [])],
            },
            channels: s.channels.map((c) =>
              c.id === payload.channelId
                ? {
                    ...c,
                    latestUpdate: payload.text || "New update",
                    latestUpdateAt: payload.timestamp || Date.now(),
                    unreadCount: c.isMuted ? c.unreadCount : c.unreadCount + 1,
                  }
                : c,
            ),
          }));
          const ch = get().channels.find((c) => c.id === payload.channelId);
          if (ch && !ch.isMuted) {
            get().pushNotification({
              type: "update",
              title: ch.name,
              body: payload.text || "New channel update",
              channelId: ch.id,
            });
          }
        }
        break;
      case "channel:reaction":
        if (payload?.channelId && payload?.updateId && payload?.emoji) {
          get().reactToUpdate(payload.channelId, payload.updateId, payload.emoji);
        }
        break;
      case "broadcast:message":
        if (payload?.id) {
          set((s) => ({
            broadcasts: s.broadcasts.map((b) =>
              b.id === payload.id
                ? { ...b, lastMessage: payload.text, updatedAt: Date.now() }
                : b,
            ),
          }));
          get().pushNotification({
            type: "broadcast",
            title: "Broadcast message",
            body: payload.text || "",
            broadcastId: payload.id,
          });
        }
        break;
      default:
        break;
    }
    const st = get();
    void persist(st.channels, st.broadcasts, st.recentSearches, st.updates, st.notifications);
  },
}));
