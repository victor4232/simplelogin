import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { LoginScreen } from "../screens/LoginScreen";
import { DashboardScreen } from "../screens/DashboardScreen"; 

const Stack = createNativeStackNavigator();

export function Routes() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ title: "Tela de Login" }}
        />
        <Stack.Screen
          name="Dashboard"
          component={DashboardScreen} 
          options={{ title: "Bem-vindo" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
