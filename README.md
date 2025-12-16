# IzraelInfo React Native (Expo) MVP

This package is a ready-to-run starter repo blueprint for:
- Expo + React Native + TypeScript
- React Navigation (tabs + stacks)
- TanStack Query + offline persistence (AsyncStorage persister)
- WordPress REST API (_embed=1)
- i18n (HU/HE/EN) + RTL toggle handling
- Home feed, Categories, Category feed, Article screen, Bookmarks, Settings

## Prereqs
- Node.js 18+ (recommended)
- npm (or yarn/pnpm)
- Expo CLI is not required (we use `npx expo`)

## Install
```bash
# 1) Unzip
unzip izraelinfo-rn-mvp.zip
cd izraelinfo-app

# 2) Install deps
npm install

# 3) Run
npx expo start
```

Open:
- iOS Simulator (requires Xcode installed) or scan QR with Expo Go on an iPhone
- Android Emulator or scan QR with Expo Go on Android

## Configure WordPress base URL
Default: https://izraelinfo.com/wp-json/wp/v2

Change it in:
`src/core/api/wpClient.ts`

## Notes on RTL
Changing RTL direction often requires an app restart to fully apply.
The Settings screen shows a message when RTL changes.

## Included scripts
- `install.sh` (macOS/Linux): one-shot install + run
