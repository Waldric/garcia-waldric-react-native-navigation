import React from "react";
import { View, Text, StyleSheet, Image, Alert } from "react-native";
import { CartItem } from "../types/cart.types";
import { useTheme } from "../../../shared/theme/useTheme";
import { formatCurrency } from "../../../shared/utils/currency";
import { calculateItemTotal } from "../utils/cart.calculations";
import QuantityStepper from "./QuantityStepper";

interface CartItemRowProps {
  item: CartItem;
  onIncrease: (productId: string) => void;
  onDecrease: (productId: string) => void;
}

export default function CartItemRow({
  item,
  onIncrease,
  onDecrease,
}: CartItemRowProps) {
  const { theme } = useTheme();
  const itemTotal = calculateItemTotal(item);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <View
        style={[
          styles.stockBadge,
          {
            backgroundColor:
              item.stock === 0 ? theme.colors.error : theme.colors.primary,
          },
        ]}
      >
        <Text style={styles.stockBadgeText}>{item.stock} left</Text>
      </View>

      <Image
        source={
          typeof item.imageUrl === "string"
            ? { uri: item.imageUrl }
            : item.imageUrl
        }
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.info}>
        <Text
          style={[styles.name, { color: theme.colors.text }]}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {item.name}
        </Text>

        <Text style={[styles.price, { color: theme.colors.textSecondary }]}>
          {formatCurrency(item.price)} × {item.quantity}
        </Text>

        <Text style={[styles.total, { color: theme.colors.primary }]}>
          {formatCurrency(itemTotal)}
        </Text>
      </View>

      <View style={styles.actions}>
        <QuantityStepper
          quantity={item.quantity}
          onIncrease={() => onIncrease(item.id)}
          onDecrease={() => {
            if (item.quantity === 1) {
              Alert.alert(
                "Remove Item",
                `Are you sure you want to remove '${item.name}' from your cart?`,
                [
                  { text: "Cancel", style: "cancel" },
                  {
                    text: "Remove",
                    style: "destructive",
                    onPress: () => onDecrease(item.id),
                  },
                ],
              );
            } else {
              onDecrease(item.id);
            }
          }}
          maxQuantity={item.stock}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 14,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    position: "relative",
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: 10,
    marginRight: 12,
  },
  info: {
    flex: 1,
    flexShrink: 1,
    justifyContent: "center",
    paddingRight: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    marginBottom: 4,
  },
  stock: {
    fontSize: 12,
    marginBottom: 4,
  },

  total: {
    fontSize: 16,
    fontWeight: "bold",
  },
  actions: {
    justifyContent: "center",
    alignItems: "flex-end",
  },
  stockBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    zIndex: 1,
  },

  stockBadgeText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
