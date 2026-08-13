# Task 5 + Task 6 Additive Implementation

This folder keeps the existing Task 1-4 architecture and adds Task 5/6 modules.

## Expo compatibility
- Expo SDK 54
- React Native 0.81
- React 19.1
- `expo-image-picker` already existed in the project.
- Added SDK 54 compatible `expo-document-picker`, `expo-audio`, and `expo-file-system`.

## Added
- Camera/gallery/video/document/audio picker
- Media preview, upload progress and retry queue service
- Voice recorder UI with waveform/playback-speed UI
- Reply preview support (existing reply flow retained)
- Reaction model/UI
- Forward screen
- Starred messages screen
- Conversation search screen with result count and navigation
- Chat Info screen
- Media viewer
- Call UI for voice/video, mute, speaker, timer, network indicator
- Call history screen
- Notification settings screen
- Storage/settings screens
- Network/background service adapter
- Notification/deep-link adapter

## Important production integration
The ZIP is intentionally safe to run in Expo Go without requiring credentials. Real WhatsApp-grade calls and push delivery require a backend:
1. WebRTC signaling/ICE/TURN service.
2. FCM/APNs credentials and a native notification provider.
3. Authenticated media upload endpoint with resumable/chunked upload.
4. Socket.IO server for call signaling and background message delivery.

The UI and service boundaries are isolated so those providers can be connected without rewriting the existing chat UI.

## Install / run
```bash
npm install
npx expo start
npx expo start --web
npm run typecheck
npm run lint
```

If npm reports an Expo package version mismatch, run:
```bash
npx expo install
```

Do not manually upgrade React Native away from the Expo SDK 54 versions.
