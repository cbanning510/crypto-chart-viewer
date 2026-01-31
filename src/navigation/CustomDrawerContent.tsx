import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {
  DrawerContentScrollView,
  DrawerContentComponentProps,
} from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { TOP_10_CRYPTOS } from '../utils/constants';
import { useCryptoStore } from '../store/useCryptoStore';
import { formatPrice, formatPercentage } from '../utils/formatters';

export const CustomDrawerContent: React.FC<DrawerContentComponentProps> = (
  props
) => {
  const prices = useCryptoStore((state) => state.prices);

  return (
    <View className="flex-1 bg-gray-900">
      <View className="bg-blue-600 p-6 pt-16">
        <Text className="text-white text-2xl font-bold">Crypto Viewer</Text>
        <Text className="text-blue-100 text-sm mt-1">Top 10 by Market Cap</Text>
      </View>

      <ScrollView className="flex-1">
        {TOP_10_CRYPTOS.map((crypto, index) => {
          const price = prices[crypto.id];
          const isPositive = price?.price_change_percentage_24h >= 0;

          return (
            <TouchableOpacity
              key={crypto.id}
              onPress={() => {
                props.navigation.navigate('CryptoDetail', {
                  cryptoId: crypto.id,
                });
                props.navigation.closeDrawer();
              }}
              className="border-b border-gray-800 p-4"
            >
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center flex-1">
                  <View className="bg-gray-800 w-10 h-10 rounded-full items-center justify-center mr-3">
                    <Text className="text-white font-bold">
                      {crypto.symbol.substring(0, 2)}
                    </Text>
                  </View>
                  
                  <View className="flex-1">
                    <Text className="text-white font-semibold">
                      {crypto.name}
                    </Text>
                    <Text className="text-gray-400 text-sm">
                      {crypto.symbol}
                    </Text>
                  </View>
                </View>

                {price && (
                  <View className="items-end">
                    <Text className="text-white text-sm font-semibold">
                      {formatPrice(price.current_price)}
                    </Text>
                    <Text
                      className={`text-xs ${
                        isPositive ? 'text-green-400' : 'text-red-400'
                      }`}
                    >
                      {formatPercentage(price.price_change_percentage_24h)}
                    </Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View className="border-t border-gray-800 p-4">
        <Text className="text-gray-500 text-xs text-center">
          Powered by CoinGecko API
        </Text>
      </View>
    </View>
  );
};
