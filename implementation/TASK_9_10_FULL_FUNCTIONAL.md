# Task 9 & 10 — Full Functional Implementation

This build expands Updates/Channels/Broadcasts and Advanced Search/Message Management to match the functional requirements with a local-first mock mode.

## How to try
1. `npm install`
2. `npx expo start --web` (or Expo Go)
3. Open **Updates** tab for channels/broadcasts
4. Open **Settings → Global Search** for search + message management

## Mock vs API
- Default: `EXPO_PUBLIC_USE_MOCK_API=true` — AsyncStorage + deterministic local data + mock socket event
- Real API: set `EXPO_PUBLIC_USE_MOCK_API=false` and `EXPO_PUBLIC_API_URL` / `EXPO_PUBLIC_SOCKET_URL`

## Covered requirements
### Task 9
Updates screen sections, channel list/details, updates with reactions/actions, admin CRUD/publish, broadcasts, channel search, socket events, notifications badge, local cache, Axios services.

### Task 10
Global search, filters, date filtering, result navigation, media search, multi-select management, delete for me/everyone, search APIs (client), socket sync hooks.
