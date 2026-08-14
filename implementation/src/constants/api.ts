export const API_ENDPOINTS = {
  LOGIN: "/auth/login",
  VERIFY_OTP: "/auth/verify-otp",
  REFRESH_TOKEN: "/auth/refresh",
  LOGOUT: "/auth/logout",
  PROFILE: "/auth/profile",
  CONTACTS: "/contacts",
  CHATS: "/chats",
  MESSAGES: (chatId: string) => `/chats/${chatId}/messages`,
} as const;

export const STORAGE_KEYS = {
  ACCESS_TOKEN: "auth.accessToken",
  REFRESH_TOKEN: "auth.refreshToken",
  CURRENT_USER: "auth.currentUser",
  MESSAGES_CACHE_PREFIX: "cache.messages.",
  CHATS_CACHE: "cache.chats",
  CONTACTS_CACHE: "cache.contacts",
} as const;

export const SOCKET_EVENTS = {
  CONNECT: "connect",
  DISCONNECT: "disconnect",
  CONNECT_ERROR: "connect_error",
  MESSAGE_SEND: "message:send",
  MESSAGE_NEW: "message:new",
  MESSAGE_DELIVERED: "message:delivered",
  MESSAGE_SEEN: "message:seen",
  USER_ONLINE: "user:online",
  USER_OFFLINE: "user:offline",
  TYPING_START: "typing:start",
  TYPING_STOP: "typing:stop",
} as const;
