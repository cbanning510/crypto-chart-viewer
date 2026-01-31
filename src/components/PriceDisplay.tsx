import React from 'react';
import { View, Text } from 'react-native';
import { Crypto } from '../types';
import { formatPrice, formatPercentage } from '../utils/formatters';

interface PriceDisplayProps {
  crypto: Crypto;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({ crypto }) => {
  const isPositive = crypto.price_change_percentage_24h >= 0;
  const changeColor = isPositive ? 'text-green-400' : 'text-red-400';

  return (
    <View className="bg-gray-800 rounded-lg p-6">
      <Text className="text-gray-400 text-sm mb-2">Current Price</Text>
      <Text className="text-white text-4xl font-bold mb-2">
        {formatPrice(crypto.current_price)}
      </Text>
      <View className="flex-row items-center">
        <Text className={`${changeColor} text-lg font-semibold`}>
          {formatPercentage(crypto.price_change_percentage_24h)}
        </Text>
        <Text className="text-gray-500 text-sm ml-2">24h</Text>
      </View>
    </View>
  );
};
