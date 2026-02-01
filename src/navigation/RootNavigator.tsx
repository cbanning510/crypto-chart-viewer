import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { DrawerNavigator } from "./DrawerNavigator";
import { AlertsScreen } from "../screens/AlertsScreen";
import { navigationRef } from "../../App";

const Stack = createStackNavigator();

const linking = {
  prefixes: ["cryptoviewer://", "exp://"],
  config: {
    screens: {
      Main: "main",
      Alerts: "alerts",
    },
  },
};

export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer ref={navigationRef} linking={linking}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: "#1f2937",
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
          },
        }}
      >
        <Stack.Screen
          name="Main"
          component={DrawerNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Alerts"
          component={AlertsScreen}
          options={{
            title: "Alerts",
            presentation: "modal",
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
