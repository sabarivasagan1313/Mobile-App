import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "@/constants/api";
import { RtChatSummary, RtMessage } from "@/types/realtime";

/** Generic JSON get/set over AsyncStorage. Never throws. */
async function getJSON<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

async function setJSON<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    // best-effort cache — a failed write shouldn't break the send flow
  }
}

function dedupeMessages(messages: RtMessage[]): RtMessage[] {
  const byId = new Map<string, RtMessage>();
  for (const m of messages) byId.set(m.id, m);
  return Array.from(byId.values()).sort((a, b) => a.createdAt - b.createdAt);
}

export const messageCache = {
  async load(chatId: string): Promise<RtMessage[]> {
    return (await getJSON<RtMessage[]>(STORAGE_KEYS.MESSAGES_CACHE_PREFIX + chatId)) ?? [];
  },
  /** Merge new/updated messages into the cache, deduping by id (prevents duplicates on reconnect sync). */
  async merge(chatId: string, incoming: RtMessage[]): Promise<RtMessage[]> {
    const existing = await messageCache.load(chatId);
    const merged = dedupeMessages([...existing, ...incoming]);
    await setJSON(STORAGE_KEYS.MESSAGES_CACHE_PREFIX + chatId, merged);
    return merged;
  },
  async replaceOne(chatId: string, message: RtMessage): Promise<RtMessage[]> {
    const existing = await messageCache.load(chatId);
    const merged = dedupeMessages([...existing.filter((m) => m.id !== message.id), message]);
    await setJSON(STORAGE_KEYS.MESSAGES_CACHE_PREFIX + chatId, merged);
    return merged;
  },
};

export const chatCache = {
  async load(): Promise<RtChatSummary[]> {
    return (await getJSON<RtChatSummary[]>(STORAGE_KEYS.CHATS_CACHE)) ?? [];
  },
  async save(chats: RtChatSummary[]): Promise<void> {
    await setJSON(STORAGE_KEYS.CHATS_CACHE, chats);
  },
};

export const userCache = {
  async load<T>(): Promise<T | null> {
    return getJSON<T>(STORAGE_KEYS.CURRENT_USER);
  },
  async save<T>(value: T): Promise<void> {
    await setJSON(STORAGE_KEYS.CURRENT_USER, value);
  },
  async clear(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    } catch {
      // ignore
    }
  },
};
