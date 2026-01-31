# Quick Start Guide

## Install & Run (Development)

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start

# 3. Choose your platform:
# - Press 'a' for Android
# - Press 'i' for iOS (Mac only)
# - Scan QR code with Expo Go app
```

## Building APK

### Option 1: EAS Build (Recommended)

```bash
# Install EAS CLI globally
npm install -g eas-cli

# Login to Expo account (create free account if needed)
eas login

# Build APK
eas build --platform android --profile preview

# Download APK from the link provided
```

### Option 2: Local Build

```bash
# Generate native Android project
npx expo prebuild --platform android

# Build APK
cd android
./gradlew assembleRelease

# APK location:
# android/app/build/outputs/apk/release/app-release.apk
```

## First Run Checklist

1. ✅ Allow notification permissions when prompted
2. ✅ Grant network access if prompted  
3. ✅ Wait for initial price data to load
4. ✅ Open drawer to see cryptocurrency list

## Testing Alerts

1. Open any cryptocurrency (e.g., Bitcoin)
2. Tap "Set Price Alert"
3. Set alert just below current price (for quick trigger)
4. Wait up to 30 seconds for price check
5. Should receive push notification when triggered
6. Tap bell icon to see triggered alerts

## Troubleshooting

**Metro bundler won't start:**
```bash
npm start --clear
```

**Build errors:**
```bash
rm -rf node_modules
npm install
```

**Notifications not working:**
- Check device notification settings
- Ensure permissions granted
- App must be in foreground for alerts to check

## Development Notes

- Prices update every 30 seconds
- Charts show last 7 days
- Pull down to manually refresh
- One alert per cryptocurrency
- All times displayed in UTC
