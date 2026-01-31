import "./global.css";
import React, { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { RootNavigator } from "./src/navigation/RootNavigator";
import { useCryptoStore } from "./src/store/useCryptoStore";
import { useAlertStore } from "./src/store/useAlertStore";
import {
  registerForPushNotifications,
  setupNotificationListener,
} from "./src/services/notificationService";
import { startAlertMonitoring } from "./src/services/alertService";
import { PRICE_UPDATE_INTERVAL } from "./src/utils/constants";

export default function App() {
  const fetchPrices = useCryptoStore((state) => state.fetchPrices);
  const loadAlerts = useAlertStore((state) => state.loadAlerts);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    // Load stored alerts
    await loadAlerts();

    // Fetch initial prices
    await fetchPrices();

    // Setup push notifications
    await registerForPushNotifications();

    // Setup notification listeners
    const cleanup = setupNotificationListener();

    // Start periodic price updates
    const priceInterval = setInterval(() => {
      fetchPrices();
    }, PRICE_UPDATE_INTERVAL);

    // Start alert monitoring
    startAlertMonitoring();

    // Cleanup on unmount
    return () => {
      clearInterval(priceInterval);
      cleanup();
    };
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="light" />
      <RootNavigator />
    </GestureHandlerRootView>
  );
}
