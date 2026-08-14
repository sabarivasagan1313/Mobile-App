import { useSearchStore } from "../state/searchStore";

export function useSearch() {
  const store = useSearchStore();
  return store;
}
