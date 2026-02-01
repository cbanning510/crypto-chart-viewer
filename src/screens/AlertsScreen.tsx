import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert as RNAlert,
} from "react-native";
import { useAlertStore } from "../store/useAlertStore";
import { AlertItem } from "../components/AlertItem";
import { Ionicons } from "@expo/vector-icons";

export const AlertsScreen: React.FC = () => {
  const triggeredAlerts = useAlertStore((state) => state.triggeredAlerts);
  const deleteTriggeredAlert = useAlertStore(
    (state) => state.deleteTriggeredAlert,
  );
  const clearTriggeredAlerts = useAlertStore(
    (state) => state.clearTriggeredAlerts,
  );

  const handleClearAll = () => {
    if (triggeredAlerts.length === 0) return;

    RNAlert.alert(
      "Clear All Alerts",
      "Are you sure you want to clear all triggered alerts?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: async () => {
            await clearTriggeredAlerts();
          },
        },
      ],
    );
  };
  const handleDeleteAlert = (alertId: string) => {
    RNAlert.alert("Delete Alert", "Remove this triggered alert?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await deleteTriggeredAlert(alertId);
        },
      },
    ]);
  };

  return (
    <View className="flex-1 bg-gray-900">
      {/* Header */}
      <View className="p-4 border-b border-gray-800">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-white text-2xl font-bold">
              Triggered Alerts
            </Text>
            <Text className="text-gray-400 text-sm mt-1">
              {triggeredAlerts.length} alert
              {triggeredAlerts.length !== 1 ? "s" : ""}
            </Text>
          </View>

          {triggeredAlerts.length > 0 && (
            <TouchableOpacity
              onPress={handleClearAll}
              className="bg-red-600/20 px-4 py-2 rounded-lg"
            >
              <Text className="text-red-400 font-semibold">Clear All</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Alerts List */}
      {triggeredAlerts.length === 0 ? (
        <View className="flex-1 items-center justify-center p-8">
          <Ionicons
            name="notifications-off-outline"
            size={64}
            color="#4b5563"
          />
          <Text className="text-gray-400 text-lg text-center mt-4">
            No Triggered Alerts
          </Text>
          <Text className="text-gray-500 text-sm text-center mt-2">
            When your price alerts are triggered, they'll appear here
          </Text>
        </View>
      ) : (
        <ScrollView className="flex-1 p-4">
          {triggeredAlerts.map((alert) => (
            <AlertItem
              key={alert.id}
              alert={alert}
              onDelete={() => handleDeleteAlert(alert.id)}
            />
          ))}

          <View className="mt-4 bg-gray-800 rounded-lg p-4">
            <View className="flex-row items-start">
              <Ionicons name="information-circle" size={20} color="#60a5fa" />
              <Text className="text-gray-400 text-sm ml-2 flex-1">
                All timestamps are in UTC.
              </Text>
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  );
};
