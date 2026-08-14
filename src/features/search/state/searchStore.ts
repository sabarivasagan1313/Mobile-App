import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import {
  DatePreset,
  ManagedMessage,
  SearchFilter,
  SearchResult,
} from "../types/search.types";
import { chats } from "@/data/chats";
import { contacts } from "@/data/contacts";
import { generateMessages } from "@/data/messages";
import { useUpdatesStore } from "@/features/updates/state/updatesStore";
import { searchService } from "../services/searchService";
import { ENV } from "@/config/env";

const KEY = "@search/recent";
const MANAGED_KEY = "@search/managed-messages";

function rangeForPreset(preset: DatePreset, from?: number, to?: number) {
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;
  switch (preset) {
    case "today": {
      const start = new Date();
      start.setHours(0, 0, 0, 0);
      return { from: start.getTime(), to: now };
    }
    case "yesterday": {
      const start = new Date();
      start.setHours(0, 0, 0, 0);
      return { from: start.getTime() - day, to: start.getTime() };
    }
    case "last7":
      return { from: now - 7 * day, to: now };
    case "last30":
      return { from: now - 30 * day, to: now };
    case "custom":
      return { from, to };
    default:
      return { from: undefined, to: undefined };
  }
}

function matches(r: SearchResult, query: string) {
  const q = query.toLowerCase();
  return (
    r.title.toLowerCase().includes(q) ||
    (r.subtitle || "").toLowerCase().includes(q) ||
    (r.text || "").toLowerCase().includes(q)
  );
}

function buildLocalResults(): SearchResult[] {
  const results: SearchResult[] = [];
  for (const chat of chats) {
    results.push({
      id: `chat-${chat.id}`,
      kind: chat.isGroup ? "groups" : "contacts",
      title: chat.name,
      subtitle: chat.lastMessage || "Chat",
      chatId: chat.id,
      timestamp: chat.timestamp || Date.now(),
    });
    const msgs = generateMessages(chat.id).slice(0, 20);
    for (const message of msgs) {
      if (message.type === "text" && message.text) {
        results.push({
          id: message.id,
          kind: "messages",
          title: message.senderName || chat.name,
          subtitle: chat.name,
          text: message.text,
          timestamp: message.timestamp,
          chatId: chat.id,
          messageId: message.id,
          senderId: message.senderId,
          starred: message.starred,
        });
      }
      if (message.type === "image" && message.imageUri) {
        results.push({
          id: `${message.id}-photo`,
          kind: "photos",
          title: chat.name,
          subtitle: "Photo",
          mediaUri: message.imageUri,
          timestamp: message.timestamp,
          chatId: chat.id,
          messageId: message.id,
        });
      }
      if (message.type === "voice") {
        results.push({
          id: `${message.id}-audio`,
          kind: "audio",
          title: chat.name,
          subtitle: "Voice message",
          timestamp: message.timestamp,
          chatId: chat.id,
          messageId: message.id,
        });
      }
    }
  }
  for (const c of contacts.slice(0, 30)) {
    results.push({
      id: `contact-${c.id}`,
      kind: "contacts",
      title: c.name,
      subtitle: c.about || "Contact",
      timestamp: Date.now(),
    });
  }
  for (const channel of useUpdatesStore.getState().channels) {
    results.push({
      id: channel.id,
      kind: "channels",
      title: channel.name,
      subtitle: `@${channel.username} · ${channel.description}`,
      text: channel.latestUpdate,
      timestamp: channel.latestUpdateAt ?? Date.now(),
    });
  }
  // demo links/docs
  results.push({
    id: "link-1",
    kind: "links",
    title: "Expo docs",
    subtitle: "https://docs.expo.dev",
    text: "https://docs.expo.dev",
    timestamp: Date.now() - 86400000,
  });
  results.push({
    id: "doc-1",
    kind: "documents",
    title: "release-plan.pdf",
    subtitle: "Document",
    timestamp: Date.now() - 3600000,
  });
  return results;
}

function applyFilters(results: SearchResult[], filter: SearchFilter, filters: SearchFilter[]) {
  const active = filters.length ? filters : filter === "all" ? [] : [filter];
  if (!active.length) return results;
  return results.filter((r) => active.includes(r.kind) || (active.includes("all" as any)));
}

interface SearchState {
  query: string;
  filter: SearchFilter;
  filters: SearchFilter[];
  datePreset: DatePreset;
  from?: number;
  to?: number;
  results: SearchResult[];
  recent: string[];
  loading: boolean;
  error?: string;
  page: number;
  hasMore: boolean;
  managed: ManagedMessage[];
  selectedIds: string[];
  setQuery: (q: string) => void;
  setFilter: (f: SearchFilter) => void;
  toggleFilter: (f: SearchFilter) => void;
  setDatePreset: (p: DatePreset) => void;
  setCustomRange: (from?: number, to?: number) => void;
  initialize: () => Promise<void>;
  search: () => Promise<void>;
  loadMore: () => Promise<void>;
  addRecent: (q: string) => Promise<void>;
  clearRecent: () => Promise<void>;
  toggleSelect: (id: string) => void;
  clearSelection: () => void;
  starSelected: () => void;
  deleteSelected: (mode: "me" | "everyone") => void;
  copySelected: () => string;
  applySocketEvent: (event: string, payload: any) => void;
}

export const useSearchStore = create<SearchState>((set, get) => ({
  query: "",
  filter: "all",
  filters: [],
  datePreset: "any",
  results: [],
  recent: [],
  loading: false,
  page: 1,
  hasMore: false,
  managed: [],
  selectedIds: [],

  setQuery: (query) => set({ query }),
  setFilter: (filter) => set({ filter, filters: filter === "all" ? [] : [filter] }),
  toggleFilter: (f) =>
    set((s) => {
      const exists = s.filters.includes(f);
      const filters = exists ? s.filters.filter((x) => x !== f) : [...s.filters, f];
      return { filters, filter: filters.length === 1 ? filters[0] : filters.length ? s.filter : "all" };
    }),
  setDatePreset: (datePreset) => set({ datePreset }),
  setCustomRange: (from, to) => set({ from, to, datePreset: "custom" }),

  initialize: async () => {
    const [raw, managedRaw] = await Promise.all([
      AsyncStorage.getItem(KEY),
      AsyncStorage.getItem(MANAGED_KEY),
    ]);
    const managed: ManagedMessage[] = managedRaw
      ? JSON.parse(managedRaw)
      : chats.slice(0, 3).flatMap((chat) =>
          generateMessages(chat.id)
            .filter((m) => m.type === "text" && m.text)
            .slice(0, 4)
            .map((m) => ({
              id: m.id,
              chatId: chat.id,
              senderName: m.senderName || "User",
              text: m.text || "",
              timestamp: m.timestamp,
              starred: !!m.starred,
            })),
        );
    set({ recent: raw ? JSON.parse(raw) : [], managed });
  },

  search: async () => {
    const { query, filter, filters, datePreset, from, to } = get();
    if (!query.trim()) {
      set({ results: [], page: 1, hasMore: false, error: undefined });
      return;
    }
    set({ loading: true, error: undefined });
    await new Promise((r) => setTimeout(r, 120));
    try {
      if (!ENV.USE_MOCK_API) {
        try {
          await searchService.messages({ q: query, filter: filter as any, page: 1 } as any);
        } catch {
          /* fall back local */
        }
      }
      const { from: f, to: t } = rangeForPreset(datePreset, from, to);
      let all = applyFilters(buildLocalResults(), filter, filters).filter((r) => matches(r, query));
      if (f) all = all.filter((r) => r.timestamp >= f);
      if (t) all = all.filter((r) => r.timestamp <= t);
      const pageSize = 30;
      set({
        results: all.slice(0, pageSize),
        page: 1,
        hasMore: all.length > pageSize,
        loading: false,
      });
      await get().addRecent(query);
    } catch (e: any) {
      set({ loading: false, error: e?.message || "Search failed" });
    }
  },

  loadMore: async () => {
    const { query, filter, filters, datePreset, from, to, page, loading, hasMore } = get();
    if (!query.trim() || loading || !hasMore) return;
    set({ loading: true });
    await new Promise((r) => setTimeout(r, 100));
    const { from: f, to: t } = rangeForPreset(datePreset, from, to);
    let all = applyFilters(buildLocalResults(), filter, filters).filter((r) => matches(r, query));
    if (f) all = all.filter((r) => r.timestamp >= f);
    if (t) all = all.filter((r) => r.timestamp <= t);
    const pageSize = 30;
    const nextPage = page + 1;
    const next = all.slice(0, nextPage * pageSize);
    set({ results: next, page: nextPage, hasMore: next.length < all.length, loading: false });
  },

  addRecent: async (q) => {
    const value = q.trim();
    if (!value) return;
    const recent = [value, ...get().recent.filter((x) => x.toLowerCase() !== value.toLowerCase())].slice(0, 12);
    set({ recent });
    await AsyncStorage.setItem(KEY, JSON.stringify(recent));
  },

  clearRecent: async () => {
    set({ recent: [] });
    await AsyncStorage.removeItem(KEY);
  },

  toggleSelect: (id) =>
    set((s) => ({
      selectedIds: s.selectedIds.includes(id)
        ? s.selectedIds.filter((x) => x !== id)
        : [...s.selectedIds, id],
    })),

  clearSelection: () => set({ selectedIds: [] }),

  starSelected: () => {
    const ids = new Set(get().selectedIds);
    set((s) => ({
      managed: s.managed.map((m) => (ids.has(m.id) ? { ...m, starred: !m.starred } : m)),
      selectedIds: [],
    }));
    void AsyncStorage.setItem(MANAGED_KEY, JSON.stringify(get().managed));
  },

  deleteSelected: (mode) => {
    const ids = new Set(get().selectedIds);
    set((s) => ({
      managed: s.managed.map((m) =>
        ids.has(m.id)
          ? {
              ...m,
              deleted: true,
              deletedForEveryone: mode === "everyone",
              text: mode === "everyone" ? "This message was deleted" : m.text,
            }
          : m,
      ),
      selectedIds: [],
    }));
    void AsyncStorage.setItem(MANAGED_KEY, JSON.stringify(get().managed));
  },

  copySelected: () => {
    const ids = new Set(get().selectedIds);
    return get()
      .managed.filter((m) => ids.has(m.id) && !m.deleted)
      .map((m) => m.text)
      .join("\n");
  },

  applySocketEvent: (event, payload) => {
    if (event === "message:deleted" && payload?.id) {
      set((s) => ({
        managed: s.managed.map((m) =>
          m.id === payload.id
            ? { ...m, deleted: true, text: "This message was deleted", deletedForEveryone: true }
            : m,
        ),
      }));
    }
    if (event === "message:starred" && payload?.id) {
      set((s) => ({
        managed: s.managed.map((m) => (m.id === payload.id ? { ...m, starred: !!payload.starred } : m)),
      }));
    }
  },
}));
