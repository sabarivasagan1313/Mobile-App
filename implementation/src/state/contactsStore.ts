import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "@/constants/api";
import { Contact } from "@/types";
import { contacts as contactsData } from "@/data/contacts";

interface ContactsState {
  contacts: Contact[];
  isLoading: boolean;
  loadContacts: () => Promise<void>;
}

/**
 * Global contacts store for the Task-4 architecture layer.
 * Reuses the existing dummy dataset from Task 3 (src/data/contacts.ts, untouched)
 * as the mock "API" source, and caches it for offline-first loading.
 */
export const useContactsStore = create<ContactsState>((set) => ({
  contacts: [],
  isLoading: false,

  loadContacts: async () => {
    set({ isLoading: true });
    try {
      const cachedRaw = await AsyncStorage.getItem(STORAGE_KEYS.CONTACTS_CACHE);
      if (cachedRaw) {
        set({ contacts: JSON.parse(cachedRaw), isLoading: false });
      }
      // "Fetch" latest — here, the bundled dummy dataset — and refresh cache.
      await new Promise((r) => setTimeout(r, 300));
      set({ contacts: contactsData, isLoading: false });
      await AsyncStorage.setItem(STORAGE_KEYS.CONTACTS_CACHE, JSON.stringify(contactsData));
    } catch {
      set({ isLoading: false });
    }
  },
}));
