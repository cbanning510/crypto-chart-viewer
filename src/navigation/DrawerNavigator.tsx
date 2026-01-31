import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { CryptoDetailScreen } from '../screens/CryptoDetailScreen';
import { CustomDrawerContent } from './CustomDrawerContent';
import { AlertBadge } from '../components/AlertBadge';

const Drawer = createDrawerNavigator();

export const DrawerNavigator: React.FC = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1f2937',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        drawerStyle: {
          width: 280,
        },
        headerRight: () => <AlertBadge />,
      }}
    >
      <Drawer.Screen
        name="CryptoDetail"
        component={CryptoDetailScreen}
        options={({ route }: any) => ({
          title: 'Crypto Details',
          headerTitle: '',
        })}
        initialParams={{ cryptoId: 'bitcoin' }}
      />
    </Drawer.Navigator>
  );
};
