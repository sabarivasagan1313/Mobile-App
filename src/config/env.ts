/**
 * Environment configuration.
 * Real values should come from EXPO_PUBLIC_* env vars (see .env).
 * USE_MOCK_API lets the whole Task-4 architecture run end-to-end inside Expo Go
 * with zero backend, while keeping every real network code path intact —
 * flip it to false once a real API/socket server is available.
 */
export const ENV = {
  API_URL: process.env.EXPO_PUBLIC_API_URL ?? "https://api.example-whatsapp-clone.dev/v1",
  SOCKET_URL: process.env.EXPO_PUBLIC_SOCKET_URL ?? "https://api.example-whatsapp-clone.dev",
  REQUEST_TIMEOUT_MS: 15000,
  USE_MOCK_API: (process.env.EXPO_PUBLIC_USE_MOCK_API ?? "true") !== "false",
} as const;
