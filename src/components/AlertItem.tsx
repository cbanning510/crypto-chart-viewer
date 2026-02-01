import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Alert } from "../types";
import { formatPrice, formatDateTimeUTC } from "../utils/formatters";

interface AlertItemProps {
  alert: Alert;
  onPress?: () => void;
  onDelete?: () => void;
}

export const AlertItem: React.FC<AlertItemProps> = ({
  alert,
  onPress,
  onDelete,
}) => {
  const isTriggered = alert.isTriggered;
  const Icon = isTriggered ? "checkmark-circle" : "notifications";
  const iconColor = isTriggered ? "#10b981" : "#60a5fa";

  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-gray-800 rounded-lg p-4 mb-3 flex-row items-start"
      disabled={!onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View className="mr-3 mt-1">
        <Ionicons name={Icon} size={24} color={iconColor} />
      </View>

      <View className="flex-1">
        <View className="flex-row items-center justify-between mb-1">
          <Text className="text-white font-semibold text-lg">
            {alert.cryptoSymbol}
          </Text>
          {isTriggered && (
            <View className="bg-green-500/20 px-2 py-1 rounded">
              <Text className="text-green-400 text-xs font-semibold">
                TRIGGERED
              </Text>
            </View>
          )}
        </View>

        <Text className="text-gray-400 mb-2">{alert.cryptoName}</Text>

        <View className="flex-row items-center mb-1">
          <Text className="text-gray-300">
            Alert when price goes{" "}
            <Text className="font-semibold text-blue-400">
              {alert.condition}
            </Text>{" "}
            {formatPrice(alert.targetPrice)}
          </Text>
        </View>

        {isTriggered && alert.currentPrice && (
          <Text className="text-green-400 text-sm mb-2">
            Triggered at {formatPrice(alert.currentPrice)}
          </Text>
        )}

        <Text className="text-gray-500 text-xs">
          {isTriggered && alert.triggeredAt
            ? `Triggered: ${formatDateTimeUTC(alert.triggeredAt)}`
            : `Created: ${formatDateTimeUTC(alert.createdAt)}`}
        </Text>
      </View>

      {onDelete && (
        <TouchableOpacity
          onPress={onDelete}
          className="ml-2 p-2"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="trash-outline" size={20} color="#ef4444" />
        </TouchableOpacity>
      )}

      {onPress && !onDelete && (
        <Ionicons name="chevron-forward" size={20} color="#6b7280" />
      )}
    </TouchableOpacity>
  );
};
