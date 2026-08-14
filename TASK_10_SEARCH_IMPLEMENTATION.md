# Task 10 — Advanced Search, Media & Message Management

Fully integrated into this Expo SDK 54 project.

## Try it
1. `npm install`
2. `npx expo start --web`
3. Settings → **Global Search**
4. Or navigate to `GlobalSearch` / `MediaSearch` / `MessageManagement`

## Features
- Global search across messages, contacts, groups, channels, media, documents, links, audio
- Debounced input, recent history, clear history
- Filters + date presets (today / yesterday / 7d / 30d)
- Result → open chat (with optional message highlight)
- Media grid search
- Multi-select: copy, star, forward, delete for me / everyone
- Axios APIs under `/search/*`
- Socket events via `src/sockets/searchSocket.ts`
- AsyncStorage cache for recent searches + managed messages

## Files
`src/features/search/**` and `src/sockets/searchSocket.ts`
