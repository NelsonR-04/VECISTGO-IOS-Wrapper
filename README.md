# VECISTGO iOS Wrapper

iOS native wrapper for VECI STGO Progressive Web App using Capacitor.

## Structure

This folder contains only the iOS native wrapper. The web app source code is in `../FRONT-END/`.

## Prerequisites

- macOS with Xcode 14+ installed
- Node.js and npm
- CocoaPods: `sudo gem install cocoapods`
- Apple Developer Account (for App Store deployment)

## Setup

```bash
# Install dependencies
npm install

# Build the web app and sync to iOS
npm run sync

# Open in Xcode
npm run open
```

## Build Process

1. **Build Web App**: `npm run build` - Builds Vue app in `../FRONT-END/dist/`
2. **Sync to iOS**: `npm run sync` - Copies web assets to iOS project
3. **Open Xcode**: `npm run open` - Opens project for building/testing

## Xcode Configuration

After opening in Xcode:

1. Set Bundle Identifier: `cl.munistgo.vecistgo`
2. Select your Apple Developer Team
3. Add Push Notifications capability
4. Enable Background Modes → Remote notifications
5. Add `GoogleService-Info.plist` for Firebase push notifications

## Folder Structure

```
VECISTGO-IOS/
├── capacitor.config.ts    # Capacitor configuration
├── package.json           # Dependencies and scripts
├── ios/                   # Native iOS project (created after setup)
│   └── App/               # Xcode project
└── README.md              # This file
```

## Firebase Setup (Push Notifications)

1. Go to Firebase Console
2. Add iOS app with bundle ID: `cl.munistgo.vecistgo`
3. Download `GoogleService-Info.plist`
4. Add to Xcode project: `ios/App/App/GoogleService-Info.plist`
5. Upload APNs authentication key to Firebase

## Development Workflow

```bash
# After making changes to FRONT-END
npm run sync

# Or manually
cd ../FRONT-END
npm run build
cd ../VECISTGO-IOS
npx cap sync ios
npx cap open ios
```

## Version Updates

Update version in:

1. `FRONT-END/package.json` → `version`
2. `FRONT-END/.env` → `VITE_APP_VERSION`
3. Xcode → General → Version & Build
# VECISTGO-IOS-Wrapper
