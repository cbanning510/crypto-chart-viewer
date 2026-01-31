import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useAlertStore } from '../store/useAlertStore';

export const AlertBadge: React.FC = () => {
  const navigation = useNavigation();
  const triggeredAlerts = useAlertStore((state) => state.triggeredAlerts);
  const count = triggeredAlerts.length;

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('Alerts' as never)}
      className="mr-4 relative"
    >
      <Ionicons name="notifications" size={28} color="#fff" />
      {count > 0 && (
        <View className="absolute -top-1 -right-1 bg-red-500 rounded-full min-w-[20px] h-5 items-center justify-center px-1">
          <Text className="text-white text-xs font-bold">
            {count > 99 ? '99+' : count}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};
