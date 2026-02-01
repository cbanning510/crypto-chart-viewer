import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "../types";

const ALERTS_STORAGE_KEY = "@crypto_alerts";
const TRIGGERED_ALERTS_STORAGE_KEY = "@triggered_alerts";

interface AlertStore {
  alerts: Alert[];
  triggeredAlerts: Alert[];
  isLoaded: boolean;
  addAlert: (
    alert: Omit<Alert, "id" | "isTriggered" | "createdAt">,
  ) => Promise<void>;
  removeAlert: (id: string) => Promise<void>;
  updateAlert: (id: string, updates: Partial<Alert>) => Promise<void>;
  triggerAlert: (alertId: string, currentPrice: number) => Promise<void>;
  clearTriggeredAlerts: () => Promise<void>;
  deleteTriggeredAlert: (id: string) => Promise<void>;
  loadAlerts: () => Promise<void>;
  getActiveAlertForCrypto: (cryptoId: string) => Alert | undefined;
}

export const useAlertStore = create<AlertStore>((set, get) => ({
  alerts: [],
  triggeredAlerts: [],
  isLoaded: false,

  loadAlerts: async () => {
    try {
      const [alertsJson, triggeredJson] = await Promise.all([
        AsyncStorage.getItem(ALERTS_STORAGE_KEY),
        AsyncStorage.getItem(TRIGGERED_ALERTS_STORAGE_KEY),
      ]);

      const alerts = alertsJson ? JSON.parse(alertsJson) : [];
      const triggeredAlerts = triggeredJson ? JSON.parse(triggeredJson) : [];

      set({ alerts, triggeredAlerts, isLoaded: true });
    } catch (error) {
      console.error("Failed to load alerts:", error);
      set({ isLoaded: true });
    }
  },

  addAlert: async (alertData) => {
    const newAlert: Alert = {
      ...alertData,
      id: `${alertData.cryptoId}-${Date.now()}`,
      createdAt: new Date().toISOString(),
      isTriggered: false,
    };

    const { alerts } = get();

    // Remove any existing alert for this crypto
    const filteredAlerts = alerts.filter(
      (a) => a.cryptoId !== alertData.cryptoId,
    );
    const updatedAlerts = [...filteredAlerts, newAlert];

    set({ alerts: updatedAlerts });

    try {
      await AsyncStorage.setItem(
        ALERTS_STORAGE_KEY,
        JSON.stringify(updatedAlerts),
      );
    } catch (error) {
      console.error("Failed to save alert:", error);
    }
  },

  removeAlert: async (id) => {
    const { alerts } = get();
    const updatedAlerts = alerts.filter((a) => a.id !== id);

    set({ alerts: updatedAlerts });

    try {
      await AsyncStorage.setItem(
        ALERTS_STORAGE_KEY,
        JSON.stringify(updatedAlerts),
      );
    } catch (error) {
      console.error("Failed to remove alert:", error);
    }
  },

  updateAlert: async (id, updates) => {
    const { alerts } = get();
    const updatedAlerts = alerts.map((a) =>
      a.id === id ? { ...a, ...updates } : a,
    );

    set({ alerts: updatedAlerts });

    try {
      await AsyncStorage.setItem(
        ALERTS_STORAGE_KEY,
        JSON.stringify(updatedAlerts),
      );
    } catch (error) {
      console.error("Failed to update alert:", error);
    }
  },

  triggerAlert: async (alertId, currentPrice) => {
    const { alerts, triggeredAlerts } = get();

    const alert = alerts.find((a) => a.id === alertId);
    if (!alert) return;

    const triggeredAlert: Alert = {
      ...alert,
      isTriggered: true,
      triggeredAt: new Date().toISOString(),
      currentPrice,
    };

    // Remove from active alerts
    const updatedAlerts = alerts.filter((a) => a.id !== alertId);

    // Add to triggered alerts
    const updatedTriggeredAlerts = [triggeredAlert, ...triggeredAlerts];

    set({
      alerts: updatedAlerts,
      triggeredAlerts: updatedTriggeredAlerts,
    });

    try {
      await Promise.all([
        AsyncStorage.setItem(ALERTS_STORAGE_KEY, JSON.stringify(updatedAlerts)),
        AsyncStorage.setItem(
          TRIGGERED_ALERTS_STORAGE_KEY,
          JSON.stringify(updatedTriggeredAlerts),
        ),
      ]);
    } catch (error) {
      console.error("Failed to trigger alert:", error);
    }
  },

  clearTriggeredAlerts: async () => {
    set({ triggeredAlerts: [] });

    try {
      await AsyncStorage.setItem(
        TRIGGERED_ALERTS_STORAGE_KEY,
        JSON.stringify([]),
      );
    } catch (error) {
      console.error("Failed to clear triggered alerts:", error);
    }
  },

  deleteTriggeredAlert: async (id: string) => {
    const { triggeredAlerts } = get();
    const updatedTriggeredAlerts = triggeredAlerts.filter((a) => a.id !== id);

    set({ triggeredAlerts: updatedTriggeredAlerts });

    try {
      await AsyncStorage.setItem(
        TRIGGERED_ALERTS_STORAGE_KEY,
        JSON.stringify(updatedTriggeredAlerts),
      );
    } catch (error) {
      console.error("Failed to delete triggered alert:", error);
    }
  },

  getActiveAlertForCrypto: (cryptoId: string) => {
    const { alerts } = get();
    return alerts.find((a) => a.cryptoId === cryptoId && !a.isTriggered);
  },
}));
