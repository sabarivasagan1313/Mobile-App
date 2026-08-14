# Task 4 — Real-Time Messaging Architecture

Added on top of the existing Task 3 UI **without changing any existing
screens, components, hooks, theme, or data files**. The only original file
touched is `App.tsx` (2 lines: it now renders the new `AuthGate` instead of
`RootNavigator` directly) — everything else below is new.

## What was added

```
src/
├── config/env.ts              # EXPO_PUBLIC_* env config + USE_MOCK_API flag
├── constants/api.ts           # endpoints, storage keys, socket event names
├── storage/
│   ├── secureStorage.ts       # expo-secure-store wrapper (tokens)
│   └── cacheStorage.ts        # AsyncStorage cache for messages/chats/user, with dedup-on-merge
├── api/
│   ├── client.ts              # axios instance, auth interceptor, refresh-token queue, global error normalization
│   ├── authApi.ts             # login / verify-otp / profile / logout
│   └── mockBackend.ts         # in-memory mock so the app runs with zero server
├── state/                     # zustand stores (Context/Redux/Zustand all satisfy the spec — zustand chosen for minimal boilerplate)
│   ├── authStore.ts           # auth status, hydrate (auto-login), login/otp/profile/logout
│   ├── contactsStore.ts       # loads Task-3's dummy contacts as the "API" source, cached
│   ├── chatsStore.ts          # chat list, unread counts, pin/mute/archive, ordering
│   ├── messagesStore.ts       # per-chat messages, cache-first load, dedup sync
│   └── presenceStore.ts       # online users + typing-by-chat
├── sockets/socketManager.ts   # connect/disconnect, reconnection, send/receive, delivered/seen, typing, presence
├── services/messageService.ts # offline outbox + reconnect sync
├── hooks/useNetworkStatus.ts  # NetInfo wrapper, fires onReconnect()
├── screens/auth/               LoginScreen, OtpScreen, ProfileSetupScreen
├── navigation/
│   ├── AuthNavigator.tsx      # Login → OTP → Profile Setup stack
│   └── AuthGate.tsx           # chooses AuthNavigator vs the ORIGINAL RootNavigator, wires bootstrapping
└── types/realtime.ts          # types for this layer, kept separate from types/index.ts
```

## Why it runs without a backend

`EXPO_PUBLIC_USE_MOCK_API` defaults to `true` (see `.env.example`). In mock
mode:
- OTP accepts any 6-digit code (e.g. `123456`).
- The socket layer simulates connect, message send → sent → delivered → seen,
  and marks the user online — with timers instead of a real server.
- Contacts load from the existing `src/data/contacts.ts` dataset.

Flip it to `false` and set `EXPO_PUBLIC_API_URL` / `EXPO_PUBLIC_SOCKET_URL`
once a real backend exists — every interceptor, refresh-token flow, and
socket.io event name is already wired for it, no code changes needed.

## Install & run

```bash
npm install
npx expo install @react-native-async-storage/async-storage expo-secure-store @react-native-community/netinfo
npx expo start
```
(`expo install` re-resolves those three native packages to the exact version
SDK 54 expects, in case npm picked a slightly different one.)

## Using it from the existing UI

The architecture is intentionally decoupled from the Task-3 screens (per the
brief: "focus is on... architecture... rather than UI"). To light up a
specific screen, e.g. `ChatScreen.tsx`, add:

```ts
import { useMessagesStore } from "@/state/messagesStore";
import { messageService } from "@/services/messageService";
import { socketManager } from "@/sockets/socketManager";

const messages = useMessagesStore((s) => s.getMessages(chatId));
useEffect(() => { messageService.openChat(chatId); }, [chatId]);
// send: socketManager.sendMessage(chatId, text)
```
That's an opt-in one-file change left for you, so the original Task-3 files
stay untouched until you decide to wire a given screen in.
