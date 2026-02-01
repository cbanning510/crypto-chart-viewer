import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { Alert } from "../types";
import { formatPrice } from "../utils/formatters";

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export const registerForPushNotifications = async (): Promise<
  string | null
> => {
  try {
    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("alerts", {
        name: "Price Alerts",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#FF231F7C",
      });
    }

    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      console.warn("Push notification permission not granted");
      return null;
    }

    return finalStatus;
  } catch (error) {
    console.error("Error registering for push notifications:", error);
    return null;
  }
};

export const sendPriceAlertNotification = async (
  alert: Alert,
): Promise<void> => {
  try {
    const title = `${alert.cryptoSymbol} Price Alert!`;
    const body = `${alert.cryptoName} is ${alert.condition} ${formatPrice(alert.targetPrice)}. Current: ${formatPrice(alert.currentPrice || 0)}`;

    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data: {
          screen: "Alerts",
          alertId: alert.id,
        },
        sound: true,
        priority: Notifications.AndroidNotificationPriority.HIGH,
      },
      trigger: null,
    });
  } catch (error) {
    console.error("Error sending notification:", error);
  }
};

export const setupNotificationListener = (
  onNotificationResponse?: (
    response: Notifications.NotificationResponse,
  ) => void,
) => {
  const responseListener =
    Notifications.addNotificationResponseReceivedListener((response) => {
      console.log(
        "Notification tapped, data:",
        response.notification.request.content.data,
      );
      onNotificationResponse?.(response);
    });

  return () => {
    responseListener.remove();
  };
};
