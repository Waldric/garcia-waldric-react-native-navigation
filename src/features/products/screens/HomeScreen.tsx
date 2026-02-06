import React, { useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { View, StyleSheet, Pressable } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../app/navigation/RootNavigator";
import ScreenContainer from "../../../shared/components/ScreenContainer";
import ProductList from "../components/ProductList";
import AppButton from "../../../shared/components/AppButton";
import { MOCK_PRODUCTS } from "../../../data/products.mock";
import { CartContext } from "../../cart/context/CartContext";
import { Product } from "../types/product.types";
import { useTheme } from "../../../shared/theme/useTheme";
import { getTotalItemCount } from "../../cart/utils/cart.calculations";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Home"
>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const cartContext = useContext(CartContext);
  const { theme, toggleTheme, themeMode } = useTheme();
  const insets = useSafeAreaInsets();
  const isDark = themeMode === "dark";

  if (!cartContext) {
    throw new Error("HomeScreen must be used within CartProvider");
  }

  const PRODUCTS_STORAGE_KEY = "@products_inventory";

  const { cart, addToCart } = cartContext;

  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const saved = await AsyncStorage.getItem(PRODUCTS_STORAGE_KEY);
        if (saved) {
          const parsed: Product[] = JSON.parse(saved);
          setProducts(parsed);
        } else {
          await AsyncStorage.setItem(
            PRODUCTS_STORAGE_KEY,
            JSON.stringify(MOCK_PRODUCTS),
          );
        }
      } catch (e) {
        setProducts(MOCK_PRODUCTS);
      }
    };

    loadProducts();
  }, []);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
  };

  const handleGoToCart = () => {
    navigation.navigate("Cart");
  };

  const cartItemCount = getTotalItemCount(cart.items);

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => {
        const isDark = themeMode === "dark";

        return (
          <Pressable
            onPress={toggleTheme}
            style={({ pressed }) => [
              styles.toggleContainer,
              {
                backgroundColor: isDark ? "#2D3440" : "#E6EEF1",
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <View
              style={[
                styles.toggleKnob,
                {
                  transform: [{ translateX: isDark ? 26 : 0 }],
                  backgroundColor: isDark ? "#4FA3A5" : "#FFFFFF",
                },
              ]}
            >
              <Ionicons
                name={isDark ? "moon" : "sunny"}
                size={14}
                color={isDark ? "#FFFFFF" : "#314653"}
              />
            </View>
          </Pressable>
        );
      },
    });
  }, [navigation, toggleTheme, themeMode, theme]);

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <ProductList products={products} onAddToCart={handleAddToCart} />
      </View>
      <View
        style={[
          styles.footer,
          {
            backgroundColor: theme.colors.background,
            borderTopColor: theme.colors.border,
            paddingBottom: 16 + insets.bottom,
          },
        ]}
      >
        <AppButton
          title={`Go to Cart ${cartItemCount > 0 ? `(${cartItemCount})` : ""}`}
          onPress={handleGoToCart}
          style={styles.cartButton}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
  },
  cartButton: {
    width: "100%",
  },
  toggleContainer: {
    width: 54,
    height: 28,
    borderRadius: 16,
    marginRight: 10,
    padding: 3,
    justifyContent: "center",
  },

  toggleKnob: {
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },

  toggleIcon: {
    fontSize: 12,
  },
});
