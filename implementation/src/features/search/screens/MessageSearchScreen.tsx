import React, { useEffect } from "react";
import GlobalSearchScreen from "./GlobalSearchScreen";
import { useSearchStore } from "../state/searchStore";

export default function MessageSearchScreen() {
  const setFilter = useSearchStore((s) => s.setFilter);
  useEffect(() => {
    setFilter("messages");
  }, [setFilter]);
  return <GlobalSearchScreen />;
}
