import React, { useContext } from "react";
import { View, FlatList, Text, StyleSheet, ListRenderItem } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../app/navigation/RootNavigator";
import ScreenContainer from "../../../shared/components/ScreenContainer";
import CartItemRow from "../components/CartItemRow";
import CartTotals from "../components/CartTotals";
import AppButton from "../../../shared/components/AppButton";
import { CartContext } from "../context/CartContext";
import { CartItem } from "../types/cart.types";
import { calculateCartTotal } from "../utils/cart.calculations";
import { useTheme } from "../../../shared/theme/useTheme";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type CartScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Cart"
>;

interface CartScreenProps {
  navigation: CartScreenNavigationProp;
}

export default function CartScreen({ navigation }: CartScreenProps) {
  const cartContext = useContext(CartContext);
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  if (!cartContext) {
    throw new Error("CartScreen must be used within CartProvider");
  }

  const { cart, increaseQuantity, decreaseQuantity } = cartContext;
  const cartTotal = calculateCartTotal(cart.items);
  const isCartEmpty = cart.items.length === 0;

  const handleProceedToCheckout = () => {
    navigation.navigate("Checkout");
  };

  const renderItem: ListRenderItem<CartItem> = ({ item }) => (
    <CartItemRow
      item={item}
      onIncrease={increaseQuantity}
      onDecrease={decreaseQuantity}
    />
  );

  const renderEmptyCart = () => (
    <View style={styles.emptyContainer}>
      <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
        Your cart is empty
      </Text>
    </View>
  );

  return (
    <ScreenContainer>
      <View style={styles.content}>
        {isCartEmpty ? (
          renderEmptyCart()
        ) : (
          <FlatList
            data={cart.items}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
          />
        )}
      </View>

      {!isCartEmpty && (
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
            title="Proceed to Checkout"
            onPress={handleProceedToCheckout}
            disabled={isCartEmpty}
            style={styles.checkoutButton}
          />
        </View>
      )}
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
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 18,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: -2 },
  },

  checkoutButton: {
    width: "100%",
  },
});
