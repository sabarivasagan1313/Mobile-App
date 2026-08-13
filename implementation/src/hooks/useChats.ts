import { useCallback, useEffect, useMemo, useState } from "react";
import { Chat } from "@/types";
import { chats as seedChats } from "@/data/chats";

export function useChats() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const t = setTimeout(() => {
      setChats(seedChats);
      setLoading(false);
    }, 900); // simulated initial load -> drives the skeleton loader
    return () => clearTimeout(t);
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 900);
  }, []);

  const visibleChats = useMemo(() => {
    const active = chats.filter((c) => !c.archived);
    const filtered = query.trim()
      ? active.filter(
          (c) =>
            c.name.toLowerCase().includes(query.trim().toLowerCase()) ||
            c.lastMessage.toLowerCase().includes(query.trim().toLowerCase()),
        )
      : active;
    return [...filtered].sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return b.timestamp - a.timestamp;
    });
  }, [chats, query]);

  const archivedChats = useMemo(() => chats.filter((c) => c.archived), [chats]);

  const togglePin = useCallback((id: string) => {
    setChats((prev) =>
      prev.map((c) => (c.id === id ? { ...c, pinned: !c.pinned } : c)),
    );
  }, []);

  const toggleMute = useCallback((id: string) => {
    setChats((prev) =>
      prev.map((c) => (c.id === id ? { ...c, muted: !c.muted } : c)),
    );
  }, []);

  const toggleArchive = useCallback((id: string) => {
    setChats((prev) =>
      prev.map((c) => (c.id === id ? { ...c, archived: !c.archived } : c)),
    );
  }, []);

  const deleteChat = useCallback((id: string) => {
    setChats((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const markRead = useCallback((id: string) => {
    setChats((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c)),
    );
  }, []);

  return {
    chats: visibleChats,
    archivedChats,
    loading,
    refreshing,
    query,
    setQuery,
    onRefresh,
    togglePin,
    toggleMute,
    toggleArchive,
    deleteChat,
    markRead,
  };
}
