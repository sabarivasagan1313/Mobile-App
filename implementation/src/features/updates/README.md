# Updates · Channels · Broadcasts (Task 9)

## Features
- Updates hub: Status + Channels + Discover + Broadcasts
- Pull to refresh, infinite scroll, loading / empty / error states
- Channel list with avatar, verified badge, latest update, unread count
- Channel details: follow/unfollow, mute, share, admin entry
- Channel updates: text / image / video / link, reactions, copy / forward / report, pagination
- Channel admin: create/edit/delete, avatar, description, admins, publish
- Broadcast lists: create, contacts, rename, delete, send message
- Channel search: debounced, suggestions, recent history, clear
- Socket.IO events (or mock live event): channel lifecycle, updates, reactions, broadcast
- Local AsyncStorage cache + optimistic UI
- Axios `channelService` / `broadcastService` with auth interceptor

## Entry
Main tab **Updates** → `UpdatesHubScreen`
