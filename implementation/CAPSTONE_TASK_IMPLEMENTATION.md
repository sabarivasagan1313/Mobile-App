# Enterprise Capstone + Groups/Communities/Security

This extension is **additive**. Existing Task 1–6 screens/components/services remain in place. The only integration changes are new navigation routes and an Enterprise Collaboration entry in Settings.

## Expo
- Expo SDK 54
- React Native 0.81
- React 19.1
- TypeScript 5.9
- Zustand
- React Navigation 7
- AsyncStorage / SecureStore
- Expo Speech
- Expo Local Authentication

## New modules

`src/features/`
- `ai/` — language detection, smart replies, summarization, translation adapter, spam scoring, TTS adapter
- `capstone/` — enterprise domain types

`src/state/capstoneStore.ts`
- persisted devices/sessions
- tasks, notes, calendar events
- groups
- privacy/settings
- audit events

`src/screens/`
- CapstoneDashboardScreen
- DevicesScreen
- CollaborationScreen
- AIWorkspaceScreen
- AdminDashboardScreen
- AdvancedSearchScreen
- FileManagementScreen
- SecurityComplianceScreen
- AccessibilityScreen
- AnalyticsDashboardScreen
- EnterpriseProfileScreen
- EnterpriseGroupsScreen
- EnterprisePrivacyScreen
- BackupSyncScreen
- CoreFeaturesScreen

## Production adapters

Real enterprise backends must be connected through the existing service layer:
- Socket.IO: multi-device/session synchronization
- Firebase/FCM: notifications
- WebRTC: calls
- speech recognition provider: voice-to-text
- enterprise API: RBAC, audit logs, departments, user suspension
- object storage: file versioning, duplicate detection and resumable uploads
- telemetry provider: crash/performance monitoring

No credentials or fake production endpoints are included.

## Run

```bash
npm install
npx expo start
```

Web:

```bash
npx expo start --web
```

TypeScript:

```bash
npm run typecheck
```

Lint:

```bash
npm run lint
```

For native-only features such as biometric authentication, build a development/native build rather than relying on Expo Go.
