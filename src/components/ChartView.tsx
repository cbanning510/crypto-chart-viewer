import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { ChartData } from '../types';
import { fetchChartData } from '../api/crypto';
import { formatPrice } from '../utils/formatters';

interface ChartViewProps {
  cryptoId: string;
  days?: number;
}

export const ChartView: React.FC<ChartViewProps> = ({ cryptoId, days = 7 }) => {
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadChartData();
  }, [cryptoId, days]);

  const loadChartData = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const data = await fetchChartData(cryptoId, days);
      setChartData(data);
    } catch (err) {
      setError('Failed to load chart data');
      // Generate mock data for demo
      generateMockData();
    } finally {
      setIsLoading(false);
    }
  };

  const generateMockData = () => {
    const basePrice = 50000;
    const mockData: ChartData[] = [];
    const now = Date.now();
    const interval = (days * 24 * 60 * 60 * 1000) / 50;

    for (let i = 0; i < 50; i++) {
      mockData.push({
        timestamp: now - (49 - i) * interval,
        price: basePrice + Math.random() * 10000 - 5000,
      });
    }
    
    setChartData(mockData);
  };

  if (isLoading) {
    return (
      <View className="h-64 items-center justify-center bg-gray-800 rounded-lg">
        <ActivityIndicator size="large" color="#60a5fa" />
        <Text className="text-gray-400 mt-4">Loading chart...</Text>
      </View>
    );
  }

  if (error || chartData.length === 0) {
    return (
      <View className="h-64 items-center justify-center bg-gray-800 rounded-lg">
        <Text className="text-gray-400">{error || 'No data available'}</Text>
      </View>
    );
  }

  const screenWidth = Dimensions.get('window').width;
  const prices = chartData.map(d => d.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceRange = maxPrice - minPrice;

  return (
    <View className="bg-gray-800 rounded-lg p-4">
      <Text className="text-gray-400 text-sm mb-2">
        {days === 1 ? 'Last 24 Hours' : `Last ${days} Days`}
      </Text>
      <LineChart
        data={{
          labels: [],
          datasets: [{
            data: prices,
          }],
        }}
        width={screenWidth - 64}
        height={220}
        chartConfig={{
          backgroundColor: '#1f2937',
          backgroundGradientFrom: '#1f2937',
          backgroundGradientTo: '#111827',
          decimalPlaces: 2,
          color: (opacity = 1) => `rgba(96, 165, 250, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(156, 163, 175, ${opacity})`,
          style: {
            borderRadius: 16,
          },
          propsForDots: {
            r: '0',
          },
          propsForBackgroundLines: {
            strokeWidth: 1,
            stroke: '#374151',
            strokeDasharray: '0',
          },
        }}
        bezier
        style={{
          borderRadius: 12,
        }}
        withHorizontalLabels={true}
        withVerticalLabels={false}
        withInnerLines={true}
        withOuterLines={false}
        withShadow={false}
        segments={4}
      />
      <View className="flex-row justify-between mt-2">
        <Text className="text-gray-500 text-xs">
          Low: {formatPrice(minPrice)}
        </Text>
        <Text className="text-gray-500 text-xs">
          High: {formatPrice(maxPrice)}
        </Text>
      </View>
    </View>
  );
};
