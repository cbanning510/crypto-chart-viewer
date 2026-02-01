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
import { ErrorBoundary } from "./src/components/ErrorBoundary";

export const navigationRef = React.createRef<any>();

export function navigate(name: string, params?: any) {
  console.log(
    "Navigate called:",
    name,
    "navigationRef.current:",
    navigationRef.current,
  );
  if (navigationRef.current) {
    navigationRef.current.navigate(name, params);
    console.log("Navigation executed");
  } else {
    console.warn("Navigation ref is null!");
  }
}

export default function App() {
  const fetchPrices = useCryptoStore((state) => state.fetchPrices);
  const loadAlerts = useAlertStore((state) => state.loadAlerts);

  useEffect(() => {
    let priceInterval: NodeJS.Timeout;
    let notificationCleanup: (() => void) | undefined;

    const initializeApp = async () => {
      await loadAlerts();
      await fetchPrices();
      await registerForPushNotifications();

      notificationCleanup = setupNotificationListener((response) => {
        console.log("Notification response handler called");
        const data = response.notification.request.content.data;
        console.log("Data:", data);

        if (data?.screen === "Alerts") {
          console.log("Attempting to navigate to Alerts screen");
          navigate("Alerts");

          setTimeout(() => {
            console.log("Delayed navigation attempt");
            navigate("Alerts");
          }, 100);
        }
      });

      priceInterval = setInterval(() => {
        fetchPrices();
      }, PRICE_UPDATE_INTERVAL);

      startAlertMonitoring();
    };

    initializeApp();

    return () => {
      if (priceInterval) {
        clearInterval(priceInterval);
      }
      if (notificationCleanup) {
        notificationCleanup();
      }
    };
  }, []);

  return (
    <ErrorBoundary>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <StatusBar style="light" />
        <RootNavigator />
      </GestureHandlerRootView>
    </ErrorBoundary>
  );
}
