import { useUpdatesStore } from "../state/updatesStore";

export function useBroadcast() {
  const { broadcasts, createBroadcast, deleteBroadcast } = useUpdatesStore();
  return { broadcasts, createBroadcast, deleteBroadcast };
}
