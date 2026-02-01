import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { useRoute, RouteProp } from "@react-navigation/native";
import { useCryptoStore } from "../store/useCryptoStore";
import { useAlertStore } from "../store/useAlertStore";
import { ChartView } from "../components/ChartView";
import { PriceDisplay } from "../components/PriceDisplay";
import { SetAlertModal } from "../components/SetAlertModal";
import { AlertItem } from "../components/AlertItem";
import { Ionicons } from "@expo/vector-icons";
import { TOP_10_CRYPTOS } from "../utils/constants";

type RouteParams = {
  CryptoDetail: {
    cryptoId: string;
  };
};

export const CryptoDetailScreen: React.FC = () => {
  const route = useRoute<RouteProp<RouteParams, "CryptoDetail">>();
  const { cryptoId } = route.params;

  const prices = useCryptoStore((state) => state.prices);
  const fetchPrices = useCryptoStore((state) => state.fetchPrices);
  const isLoading = useCryptoStore((state) => state.isLoading);

  const getActiveAlertForCrypto = useAlertStore(
    (state) => state.getActiveAlertForCrypto,
  );

  const [modalVisible, setModalVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const crypto = prices[cryptoId];
  const activeAlert = getActiveAlertForCrypto(cryptoId);

  const cryptoInfo = TOP_10_CRYPTOS.find((c) => c.id === cryptoId) || {
    name: crypto?.name || "",
    symbol: crypto?.symbol || "",
  };

  useEffect(() => {
    if (!crypto) {
      fetchPrices();
    }
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchPrices();
    setRefreshing(false);
  };

  if (!crypto && isLoading) {
    return (
      <View className="flex-1 bg-gray-900 items-center justify-center">
        <ActivityIndicator size="large" color="#60a5fa" />
        <Text className="text-gray-400 mt-4">Loading...</Text>
      </View>
    );
  }

  if (!crypto) {
    return (
      <View className="flex-1 bg-gray-900 items-center justify-center">
        <Text className="text-gray-400">Crypto not found</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-900">
      <ScrollView
        className="flex-1"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor="#60a5fa"
          />
        }
      >
        <View className="p-4">
          {/* Header */}
          <View className="mb-6">
            <Text className="text-gray-400 text-sm mb-1">
              {cryptoInfo.symbol}
            </Text>
            <Text className="text-white text-3xl font-bold">
              {cryptoInfo.name}
            </Text>
          </View>

          {/* Price Display */}
          <PriceDisplay crypto={crypto} />

          {/* Chart */}
          <View className="mt-4">
            <ChartView cryptoId={cryptoId} days={7} />
          </View>

          {/* Active Alert */}
          {activeAlert && (
            <View className="mt-4">
              <Text className="text-gray-400 text-sm mb-2">Active Alert</Text>
              <AlertItem alert={activeAlert} />
            </View>
          )}

          <TouchableOpacity
            onPress={() => setModalVisible(true)}
            activeOpacity={0.9}
            className="mt-6 bg-blue-600 rounded-xl py-4 px-5 flex-row items-center justify-center w-full"
          >
            <Ionicons name="notifications-outline" size={24} color="white" />
            <Text className="text-white text-lg font-semibold ml-3">
              {activeAlert ? "Update Price Alert" : "Set Price Alert"}
            </Text>
          </TouchableOpacity>

          {activeAlert && (
            <Text className="text-blue-300 text-sm mt-2 text-center">
              Active alert set – tap to update
            </Text>
          )}

          {/* Info Section */}
          <View className="mt-6 bg-gray-800 rounded-lg p-4">
            <Text className="text-gray-400 text-sm mb-2">About Alerts</Text>
            <Text className="text-gray-300 text-sm leading-6">
              Set a price alert to get notified when {cryptoInfo.symbol} reaches
              your target price. You'll receive a push notification when the
              condition is met.
            </Text>
          </View>
        </View>
      </ScrollView>

      <SetAlertModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        cryptoId={cryptoId}
        cryptoName={cryptoInfo.name}
        cryptoSymbol={cryptoInfo.symbol}
        currentPrice={crypto.current_price}
        existingAlert={activeAlert}
      />
    </View>
  );
};
