import * as SecureStore from "expo-secure-store";

/**
 * Thin wrapper around expo-secure-store for auth tokens.
 * Falls back to no-op-safe behaviour on failure instead of throwing,
 * since a corrupt keychain entry shouldn't crash the app.
 */
export const secureStorage = {
  async getItem(key: string): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(key);
    } catch {
      return null;
    }
  },
  async setItem(key: string, value: string): Promise<void> {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch {
      // ignore — non-fatal, user will just be asked to log in again
    }
  },
  async removeItem(key: string): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch {
      // ignore
    }
  },
};
