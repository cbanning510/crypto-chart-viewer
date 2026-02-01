import React, { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert as RNAlert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Alert } from "../types";
import { useAlertStore } from "../store/useAlertStore";
import { formatPrice } from "../utils/formatters";

interface SetAlertModalProps {
  visible: boolean;
  onClose: () => void;
  cryptoId: string;
  cryptoName: string;
  cryptoSymbol: string;
  currentPrice: number;
  existingAlert?: Alert;
}

export const SetAlertModal: React.FC<SetAlertModalProps> = ({
  visible,
  onClose,
  cryptoId,
  cryptoName,
  cryptoSymbol,
  currentPrice,
  existingAlert,
}) => {
  const [targetPrice, setTargetPrice] = useState(
    existingAlert?.targetPrice.toString() || "",
  );
  const [condition, setCondition] = useState<"above" | "below">(
    existingAlert?.condition || "above",
  );

  const addAlert = useAlertStore((state) => state.addAlert);
  const removeAlert = useAlertStore((state) => state.removeAlert);

  useEffect(() => {
    if (visible) {
      setTargetPrice(existingAlert?.targetPrice.toString() || "");
      setCondition(existingAlert?.condition || "above");
    }
  }, [visible, existingAlert, cryptoId]);

  const handleSave = async () => {
    const price = parseFloat(targetPrice);

    if (isNaN(price) || price <= 0) {
      RNAlert.alert("Invalid Price", "Please enter a valid price");
      return;
    }

    await addAlert({
      cryptoId,
      cryptoName,
      cryptoSymbol,
      targetPrice: price,
      condition,
    });

    RNAlert.alert(
      "Alert Set",
      `You'll be notified when ${cryptoSymbol} goes ${condition} ${formatPrice(
        price,
      )}`,
    );

    onClose();
  };

  const handleDelete = async () => {
    if (!existingAlert) return;

    RNAlert.alert(
      "Delete Alert",
      "Are you sure you want to delete this alert?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await removeAlert(existingAlert.id);
            onClose();
          },
        },
      ],
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 justify-end"
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={onClose}
          className="flex-1 bg-black/50"
        />

        <View className="bg-gray-900 rounded-t-3xl p-6">
          <View className="w-12 h-1 bg-gray-600 rounded-full self-center mb-4" />

          <Text className="text-white text-2xl font-bold mb-2">
            Set Price Alert
          </Text>
          <Text className="text-gray-400 mb-6">
            {cryptoName} ({cryptoSymbol})
          </Text>

          <Text className="text-gray-400 text-sm mb-2">
            Current Price: {formatPrice(currentPrice)}
          </Text>

          <Text className="text-gray-400 text-sm mb-2">Alert Condition</Text>

          <View className="flex-row mb-6" style={{ gap: 12 }}>
            <TouchableOpacity
              onPress={() => setCondition("above")}
              className="flex-1 p-4 rounded-lg bg-gray-800 flex-row items-center justify-center"
            >
              <Text
                className={
                  condition === "above" ? "text-blue-500" : "text-gray-500"
                }
              >
                {condition === "above" ? "●" : "○"}
              </Text>
              <Text className="text-white text-base font-semibold ml-2">
                Above
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setCondition("below")}
              className="flex-1 p-4 rounded-lg bg-gray-800 flex-row items-center justify-center"
            >
              <Text
                className={
                  condition === "below" ? "text-blue-500" : "text-gray-500"
                }
              >
                {condition === "below" ? "●" : "○"}
              </Text>
              <Text className="text-white text-base font-semibold ml-2">
                Below
              </Text>
            </TouchableOpacity>
          </View>

          <View className="bg-gray-800 rounded-lg p-4 flex-row items-center mb-6">
            <Text className="text-gray-400 text-lg mt-1.5 mr-3">$</Text>
            <TextInput
              value={targetPrice}
              onChangeText={setTargetPrice}
              placeholder="Enter target price"
              placeholderTextColor="#6b7280"
              keyboardType="decimal-pad"
              className="flex-1 text-white text-lg"
            />
          </View>

          <View className="flex-row" style={{ gap: 12 }}>
            {existingAlert && (
              <TouchableOpacity
                onPress={handleDelete}
                className="flex-1 bg-red-600 p-4 rounded-lg"
              >
                <Text className="text-white text-center font-semibold">
                  Delete
                </Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              onPress={handleSave}
              className="flex-1 bg-blue-600 p-4 rounded-lg"
            >
              <Text className="text-white text-center font-semibold">
                {existingAlert ? "Update Alert" : "Set Alert"}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={onClose} className="mt-4 p-4">
            <Text className="text-gray-400 text-center">Cancel</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};
