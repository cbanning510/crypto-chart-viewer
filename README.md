# 📈 Crypto Chart Viewer

A modern React Native mobile application for tracking cryptocurrency prices, viewing interactive charts, and setting custom price alerts.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)

## ✨ Features

- 📊 **Interactive Charts** - View 7-day price history for top 10 cryptocurrencies
- 🔔 **Price Alerts** - Set custom alerts when prices go above or below your target
- 📲 **Push Notifications** - Get instant notifications when your alerts trigger
- 💾 **Persistent Storage** - Alerts saved locally and persist across app restarts
- 🎨 **Beautiful UI** - Dark mode design with smooth animations
- 🔄 **Real-time Updates** - Prices update every 30 seconds
- 📱 **Cross-Platform** - Works on both iOS and Android

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Expo CLI (optional, but recommended)
- iOS Simulator (Mac only) or Android Emulator

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd crypto-chart-viewer

# Install dependencies
npm install

# Start the development server
npm start
```

### Running on Devices

**iOS:**
```bash
npm run ios
```

**Android:**
```bash
npm run android
```

**Expo Go (Physical Device):**
1. Install Expo Go from App Store / Play Store
2. Run `npm start`
3. Scan the QR code with your device camera

## 📱 Building APK

### Using EAS Build (Recommended)

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure EAS
eas build:configure

# Build Android APK
eas build --platform android --profile preview
```

The APK will be available for download from the EAS dashboard after the build completes.

### Local Build (Alternative)

```bash
# Build locally (requires Android Studio)
npx expo prebuild
cd android
./gradlew assembleRelease

# APK location:
# android/app/build/outputs/apk/release/app-release.apk
```

## 🏗️ Architecture

### Tech Stack

- **Framework**: Expo SDK (React Native)
- **Language**: TypeScript
- **Navigation**: React Navigation (Drawer + Stack)
- **State Management**: Zustand
- **Styling**: NativeWind (Tailwind CSS)
- **Charts**: react-native-chart-kit
- **API**: CoinGecko Free Tier
- **Storage**: AsyncStorage
- **Notifications**: expo-notifications

### Project Structure

```
src/
├── api/              # API client and data fetching
├── components/       # Reusable UI components
├── navigation/       # Navigation configuration
├── screens/          # Screen components
├── services/         # Business logic (alerts, notifications)
├── store/            # Zustand state management
├── types/            # TypeScript interfaces
└── utils/            # Helper functions and constants
```

## 📖 Usage

### Setting a Price Alert

1. Open the drawer (swipe right or tap menu icon)
2. Select a cryptocurrency
3. Tap "Set Price Alert"
4. Choose "Above" or "Below"
5. Enter your target price
6. Tap "Set Alert"

### Viewing Triggered Alerts

1. Tap the notification bell icon (top-right)
2. View all triggered alerts with timestamps
3. Tap "Clear All" to remove triggered alerts

### Refreshing Prices

- Pull down on any detail screen to manually refresh
- Prices automatically update every 30 seconds

## 🔧 Configuration

### Supported Cryptocurrencies

The app tracks the top 10 cryptocurrencies by market cap:

1. Bitcoin (BTC)
2. Ethereum (ETH)
3. Tether (USDT)
4. BNB (BNB)
5. Solana (SOL)
6. USDC (USDC)
7. XRP (XRP)
8. Cardano (ADA)
9. Dogecoin (DOGE)
10. TRON (TRX)

To modify the list, edit `src/utils/constants.ts`.

### Update Intervals

Update intervals can be configured in `src/utils/constants.ts`:

```typescript
export const PRICE_UPDATE_INTERVAL = 30000; // 30 seconds
export const CHART_DAYS = 7; // 7 days of historical data
```

## 🧪 Testing

### Manual Testing

See `OVERVIEW.md` for complete testing checklist.

### Key Test Cases

- ✅ Navigation between screens
- ✅ Price data loading and display
- ✅ Chart rendering with animations
- ✅ Alert creation and updates
- ✅ Notification badge updates
- ✅ Alert persistence across restarts
- ✅ Push notification delivery
- ✅ Error handling and offline scenarios

## ⚠️ Limitations

- **API Rate Limits**: CoinGecko free tier limits requests (30s interval mitigates this)
- **Background Updates**: Alerts only checked when app is in foreground
- **Single Alert**: Only one alert per cryptocurrency at a time
- **Network Required**: App requires internet connection for price data

See `OVERVIEW.md` for detailed discussion of trade-offs and future improvements.

## 🐛 Troubleshooting

### Common Issues

**Charts not rendering:**
- Ensure `react-native-svg` is installed
- Clear cache: `npm start --clear`

**Notifications not working:**
- Grant notification permissions when prompted
- Check device notification settings

**Build errors:**
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear Metro bundler cache: `npm start --clear`

**API failures:**
- App will use mock data as fallback
- Check internet connection
- CoinGecko API may be rate limited

## 📄 Documentation

- **OVERVIEW.md** - Detailed technical documentation
- **app.json** - Expo configuration
- **package.json** - Dependencies and scripts

## 🔒 Privacy & Security

- No user accounts or authentication required
- No personal data collected
- Alerts stored locally on device only
- API requests made directly to CoinGecko (no intermediary servers)

## 📝 License

This project is built as a coding challenge demonstration.

## 🤝 Contributing

This is a demonstration project for a coding challenge. Feedback and suggestions are welcome!

## 📧 Contact

Built by Christopher - Senior React Native Engineer

---

**Note**: This app uses the CoinGecko Free API. For production use, consider upgrading to a paid tier for higher rate limits and guaranteed uptime.
