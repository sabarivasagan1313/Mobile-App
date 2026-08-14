import { useEffect, useRef, useState } from "react";
import NetInfo from "@react-native-community/netinfo";

/**
 * Tracks connectivity and reports reconnect transitions, so callers can
 * trigger a chat/message sync exactly when the network comes back.
 */
export function useNetworkStatus(onReconnect?: () => void) {
  const [isConnected, setIsConnected] = useState(true);
  const wasOffline = useRef(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const connected = !!state.isConnected && state.isInternetReachable !== false;
      setIsConnected(connected);
      if (connected && wasOffline.current) {
        onReconnect?.();
      }
      wasOffline.current = !connected;
    });
    return unsubscribe;
  }, [onReconnect]);

  return { isConnected };
}
