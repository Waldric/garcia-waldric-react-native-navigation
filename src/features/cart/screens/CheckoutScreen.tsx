import React, { useContext } from "react";
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  Alert,
  ListRenderItem,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { CommonActions } from "@react-navigation/native";
import { RootStackParamList } from "../../../app/navigation/RootNavigator";
import ScreenContainer from "../../../shared/components/ScreenContainer";
import CartTotals from "../components/CartTotals";
import AppButton from "../../../shared/components/AppButton";
import { CartContext } from "../context/CartContext";
import { CartItem } from "../types/cart.types";
import {
  calculateCartTotal,
  calculateItemTotal,
} from "../utils/cart.calculations";
import { useTheme } from "../../../shared/theme/useTheme";
import { formatCurrency } from "../../../shared/utils/currency";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Product } from "../../products/types/product.types";

type CheckoutScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Checkout"
>;

interface CheckoutScreenProps {
  navigation: CheckoutScreenNavigationProp;
}

export default function CheckoutScreen({ navigation }: CheckoutScreenProps) {
  const cartContext = useContext(CartContext);
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  if (!cartContext) {
    throw new Error("CheckoutScreen must be used within CartProvider");
  }

  const { cart, clearCart } = cartContext;
  const cartTotal = calculateCartTotal(cart.items);

  const PRODUCTS_STORAGE_KEY = "@products_inventory";

  const handleCheckout = () => {
    if (cart.items.length === 0) {
      Alert.alert("Cart is empty", "Add items before checking out.");
      return;
    }

    Alert.alert(
      "Confirm Checkout",
      `You’re about to checkout ${formatCurrency(cartTotal)}. Continue?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Checkout",
          onPress: () => {
            Alert.alert("Checkout successful ✅", "", [
              {
                text: "OK",
                onPress: async () => {
                  await applyCheckoutToInventory();
                  clearCart();
                  navigation.dispatch(
                    CommonActions.reset({
                      index: 0,
                      routes: [{ name: "Home" }],
                    }),
                  );
                },
              },
            ]);
          },
        },
      ],
    );
  };

  const renderItem: ListRenderItem<CartItem> = ({ item }) => {
    const itemTotal = calculateItemTotal(item);

    return (
      <View
        style={[
          styles.item,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <View style={styles.itemInfo}>
          <Text style={[styles.itemName, { color: theme.colors.text }]}>
            {item.name}
          </Text>
          <Text
            style={[styles.itemDetails, { color: theme.colors.textSecondary }]}
          >
            Qty: {item.quantity} × {formatCurrency(item.price)}
          </Text>
        </View>
        <Text style={[styles.itemPrice, { color: theme.colors.primary }]}>
          {formatCurrency(itemTotal)}
        </Text>
      </View>
    );
  };

  const applyCheckoutToInventory = async () => {
    try {
      const saved = await AsyncStorage.getItem(PRODUCTS_STORAGE_KEY);
      const currentProducts: Product[] = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(currentProducts) || currentProducts.length === 0)
        return;

      const updated = currentProducts
        .map((p) => {
          const cartItem = cart.items.find((ci) => ci.id === p.id);
          if (!cartItem) return p;
          return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
        })
        .filter((p) => p.stock > 0);

      await AsyncStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {}
  };

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerShadowVisible: false,
      headerBackground: () => (
        <View
          style={{
            flex: 1,
            backgroundColor: theme.colors.background,
            borderBottomWidth: StyleSheet.hairlineWidth,
            borderBottomColor: theme.colors.border,
          }}
        />
      ),
    });
  }, [navigation, theme.colors.background, theme.colors.border]);

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <FlatList
          data={cart.items}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
        />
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
        <CartTotals total={cartTotal} />
        <AppButton
          title="Checkout"
          onPress={handleCheckout}
          style={styles.checkoutButton}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  list: {
    padding: 16,
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  itemDetails: {
    fontSize: 14,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: "bold",
  },
  footer: {
    padding: 16,
    paddingBottom: 28,
    borderTopWidth: 1,
  },
  checkoutButton: {
    width: "100%",
  },
});
