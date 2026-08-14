import { AppState, AppStateStatus } from "react-native";
import NetInfo from "@react-native-community/netinfo";

export function startBackgroundServices(onOnline?: (online: boolean) => void) {
  const unsubscribeNet = NetInfo.addEventListener(state => onOnline?.(Boolean(state.isConnected)));
  const listener = (state: AppStateStatus) => {
    if (state === "active") onOnline?.(true);
  };
  const sub = AppState.addEventListener("change", listener);
  return () => { unsubscribeNet(); sub.remove(); };
}
