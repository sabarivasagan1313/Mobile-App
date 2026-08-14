# WhatsApp Clone — Chat List & Chat Screen (Expo SDK 54)

Implements Task 1 (Chat List) and Task 2 (Chat Screen) end to end, in TypeScript, with every bonus feature from both specs plus a few extras.

## Run it

```bash
npm install
npx expo start
```

Scan the QR with **Expo Go**, or press `i` / `a` for a simulator/emulator.

## What's included

### Task 1 — Chat List Screen
- Header: title, camera → Contacts, search toggle, three-dot menu (Archived chats, dark/light mode, settings)
- SearchBar filters the list live; shows "No chats found" on zero matches
- `ChatItem`: avatar, name, last message, timestamp, unread badge, mute icon, pin icon, **online indicator**, **verified badge**, **read-receipt ticks**
- 20 dummy chats in `src/data/chats.ts`
- Tap → Chat screen. Long-press → `ChatActionSheet` (pin/mute/archive/delete)
- Animated FAB → Contacts screen
- Custom `BottomNavigation` (Chats/Updates/Communities/Calls) — all four tabs are fully real screens, not placeholders
- **Bonus:** swipe-left-to-archive, swipe-right-to-pin, pull-to-refresh, skeleton loader on initial load, dark mode toggle, animated FAB, online indicator, verified badge, status indicator

### Task 2 — Chat Screen
- `ChatHeader`: back, avatar, name, online/typing status, video/voice call icons, menu
- `MessageBubble` supports text, image, and voice (UI) messages, each with timestamp + delivery ticks (sent/delivered/read)
- 50+ generated dummy messages per chat in `src/data/messages.ts`, spread across multiple days
- `MessageInput`: emoji/attach/camera buttons, mic ↔ send toggle based on input, clears after sending
- Long-press → `MessageMenu` (reply/forward/copy/star/delete)
- `DateSeparator` (Today / Yesterday / full date)
- Auto-scrolls to latest message on send
- **Bonus:** reply preview above composer + swipe-to-reply gesture, message selection mode with bulk delete, starred indicator, animated message appearance, typing indicator, scroll-to-bottom button

### Extra functionality (beyond the two task docs)
- App-wide **dark/light theme system** (`src/theme/ThemeContext.tsx`), toggled from the header menu
- **Archived Chats** screen (swipe or long-press to archive from the list)
- **Contacts** screen (FAB destination)
- Real **Updates**, **Communities**, and **Calls** tab screens

## Verified
- `npx tsc --noEmit` — 0 errors
- `npx eslint . --ext .ts,.tsx` — 0 warnings

## Folder structure

```text
src/
├── assets/
├── components/       Header, SearchBar, ChatItem, FloatingButton, BottomNavigation,
│                      ChatActionSheet, SkeletonLoader, ChatHeader, MessageBubble,
│                      MessageInput, DateSeparator, DeliveryStatus, MessageMenu, TypingIndicator
├── navigation/        RootNavigator, MainTabs
├── screens/           ChatListScreen, ChatScreen, ContactsScreen, ArchivedChatsScreen,
│                      UpdatesScreen, CommunitiesScreen, CallsScreen
├── data/              chats.ts, messages.ts, contacts.ts
├── hooks/             useChats, useMessages
├── theme/             theme.ts, ThemeContext.tsx
├── types/
└── utils/             formatters.ts
```


## Tasks 9–10
See `TASK_9_10_IMPLEMENTATION.md` for the Updates/Channels/Broadcasts and Advanced Search/Message Management implementation added on top of the existing Expo SDK 54 project.
