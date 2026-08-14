import React, { useCallback, useEffect } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { useAuthStore } from "@/state/authStore";
import { useChatsStore } from "@/state/chatsStore";
import { useContactsStore } from "@/state/contactsStore";
import { socketManager } from "@/sockets/socketManager";
import { messageService } from "@/services/messageService";
import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import AuthNavigator from "@/navigation/AuthNavigator";
import RootNavigator from "@/navigation/RootNavigator";

/**
 * Sits above the app's existing RootNavigator (unmodified) and the new
 * AuthNavigator, and owns the Task-4 bootstrapping:
 *  - hydrate auth on launch (auto-login if a valid token exists)
 *  - navigation guard: unauthenticated users only ever see AuthNavigator
 *  - connect/disconnect the socket as auth state changes
 *  - load cached chats/contacts, and sync the outbox when connectivity returns
 * This is the ONLY place RootNavigator's own screens are reached — nothing
 * inside RootNavigator or its screens/components had to change.
 */
const AuthGate: React.FC = () => {
  const status = useAuthStore((s) => s.status);
  const user = useAuthStore((s) => s.user);
  const hydrate = useAuthStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (status === "authenticated" && user) {
      socketManager.connect(user.id, "token"); // real token is attached internally via secureStorage
      useChatsStore.getState().loadFromCache();
      useContactsStore.getState().loadContacts();
    }
    if (status === "unauthenticated") {
      socketManager.disconnect();
    }
    return () => {
      if (status !== "authenticated") socketManager.disconnect();
    };
  }, [status, user]);

  const onReconnect = useCallback(() => {
    messageService.syncAfterReconnect();
  }, []);
  useNetworkStatus(onReconnect);

  if (status === "idle" || status === "hydrating") {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color="#00A884" size="large" />
      </View>
    );
  }

  if (status !== "authenticated") {
    return (
      <NavigationContainer>
        <AuthNavigator />
      </NavigationContainer>
    );
  }

  // Authenticated: hand off entirely to the original, untouched RootNavigator
  // (which already renders its own NavigationContainer).
  return <RootNavigator />;
};

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#0B141A" },
});

export default AuthGate;
