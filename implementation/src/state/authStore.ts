import { create } from "zustand";
import { STORAGE_KEYS } from "@/constants/api";
import { secureStorage } from "@/storage/secureStorage";
import { userCache } from "@/storage/cacheStorage";
import { authApi } from "@/api/authApi";
import { AuthUser } from "@/types/realtime";

type AuthStatus = "idle" | "hydrating" | "authenticated" | "unauthenticated";

interface AuthState {
  status: AuthStatus;
  user: AuthUser | null;
  pendingPhone: string | null;
  error: string | null;

  hydrate: () => Promise<void>;
  requestOtp: (phone: string) => Promise<void>;
  verifyOtp: (otp: string) => Promise<{ isNewUser: boolean }>;
  completeProfile: (patch: Partial<AuthUser>) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  status: "idle",
  user: null,
  pendingPhone: null,
  error: null,

  // "Automatic login if a valid token exists"
  hydrate: async () => {
    set({ status: "hydrating" });
    const token = await secureStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    if (!token) {
      set({ status: "unauthenticated" });
      return;
    }
    const cachedUser = await userCache.load<AuthUser>();
    set({ status: "authenticated", user: cachedUser });
  },

  requestOtp: async (phone: string) => {
    set({ error: null });
    await authApi.requestOtp(phone);
    set({ pendingPhone: phone });
  },

  verifyOtp: async (otp: string) => {
    const phone = get().pendingPhone;
    if (!phone) throw new Error("No phone number to verify. Please restart login.");
    set({ error: null });
    const result = await authApi.verifyOtp(phone, otp);
    await secureStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, result.accessToken);
    await secureStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, result.refreshToken);
    await userCache.save(result.user);
    set({ user: result.user, status: "authenticated" });
    return { isNewUser: result.isNewUser };
  },

  completeProfile: async (patch: Partial<AuthUser>) => {
    await authApi.updateProfile(patch);
    const merged = { ...(get().user as AuthUser), ...patch };
    await userCache.save(merged);
    set({ user: merged });
  },

  logout: async () => {
    await authApi.logout();
    await secureStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    await secureStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
    await userCache.clear();
    set({ user: null, status: "unauthenticated", pendingPhone: null });
  },

  clearError: () => set({ error: null }),
}));
