
import { useCallback, useEffect, useMemo } from "react";
import { useStatusStore } from "../state/statusStore";

export function useStatus() {
  const store = useStatusStore();
  useEffect(() => {
    void store.hydrate();
    const timer = setInterval(store.purgeExpired, 60_000);
    return () => clearInterval(timer);
  }, [store.hydrate, store.purgeExpired]);

  const active = useMemo(() => store.statuses.filter((s) => s.expiresAt > Date.now()), [store.statuses]);
  const recent = active.filter((s) => s.ownerId !== "me" && !s.viewed);
  const viewed = active.filter((s) => s.ownerId !== "me" && s.viewed);

  const retry = useCallback((id: string) => store.updateUpload(id, 0, "queued"), [store.updateUpload]);
  return { ...store, active, recent, viewed, retry };
}
