import { useEffect, useMemo, useState } from "react";
import { useUpdatesStore } from "../state/updatesStore";

export function useChannels(query = "") {
  const store = useUpdatesStore();
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    store.initialize();
  }, []);

  const channels = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return store.channels;
    return store.channels.filter((c) =>
      c.name.toLowerCase().includes(q) ||
      c.username.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q)
    );
  }, [query, store.channels]);

  useEffect(() => {
    if (!query.trim()) return;
    setSearching(true);
    const timer = setTimeout(() => setSearching(false), 250);
    return () => clearTimeout(timer);
  }, [query]);

  return { ...store, channels, searching };
}
