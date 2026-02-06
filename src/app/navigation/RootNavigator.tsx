import React, { useEffect } from "react";
import { View, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../../features/products/screens/HomeScreen";
import CartScreen from "../../features/cart/screens/CartScreen";
import CheckoutScreen from "../../features/cart/screens/CheckoutScreen";
import { useTheme } from "../../shared/theme/useTheme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MOCK_PRODUCTS } from "../../data/products.mock";

export type RootStackParamList = {
  Home: undefined;
  Cart: undefined;
  Checkout: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const { theme, themeMode } = useTheme();
  const isLight = themeMode === "light";

  const headerBackgroundColor = isLight ? "#FFFFFF" : theme.colors.background;

  const headerDividerColor = isLight ? "#E5E7EB" : theme.colors.textSecondary;

  const PRODUCTS_STORAGE_KEY = "@products_inventory";

  useEffect(() => {
    const resetProductsForDemo = async () => {
      try {
        await AsyncStorage.setItem(
          PRODUCTS_STORAGE_KEY,
          JSON.stringify(MOCK_PRODUCTS),
        );
      } catch (e) {}
    };

    resetProductsForDemo();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerTransparent: false,
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: "transparent",
          },
          headerBackground: () => (
            <View style={{ flex: 1, backgroundColor: headerBackgroundColor }}>
              <View
                pointerEvents="none"
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: StyleSheet.hairlineWidth,
                  backgroundColor: "#78787855",
                }}
              />
            </View>
          ),

          headerTintColor: theme.colors.text,
          headerTitleStyle: {
            fontWeight: "bold",
            fontSize: 18,
          },
          contentStyle: {
            backgroundColor: theme.colors.background,
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Home" }}
        />
        <Stack.Screen
          name="Cart"
          component={CartScreen}
          options={{ title: "Shopping Cart" }}
        />
        <Stack.Screen
          name="Checkout"
          component={CheckoutScreen}
          options={{ title: "Checkout" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
