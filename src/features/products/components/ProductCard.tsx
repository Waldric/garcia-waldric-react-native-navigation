import React from "react";
import { View, Text, StyleSheet, Image, Alert } from "react-native";
import { Product } from "../types/product.types";
import { useTheme } from "../../../shared/theme/useTheme";
import { formatCurrency } from "../../../shared/utils/currency";
import AppButton from "../../../shared/components/AppButton";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  const { theme } = useTheme();

  const handleAddToCart = () => {
    onAddToCart(product);

    Alert.alert(
      "Added to Cart",
      `✅ ${product.name} has been added to your cart.`,
    );
  };

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <Image
        source={
          typeof product.imageUrl === "string"
            ? { uri: product.imageUrl }
            : product.imageUrl
        }
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.info}>
        <Text style={[styles.name, { color: theme.colors.text }]}>
          {product.name}
        </Text>
        <Text style={[styles.price, { color: theme.colors.primary }]}>
          {formatCurrency(product.price)}
        </Text>
        <Text style={[styles.stock, { color: theme.colors.textSecondary }]}>
          Stock: {product.stock}
        </Text>
      </View>
      <AppButton
        title="Add to Cart"
        onPress={handleAddToCart}
        disabled={product.stock === 0}
        style={styles.button}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 8,
    marginBottom: 12,
  },
  info: {
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  price: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  stock: {
    fontSize: 14,
  },
  button: {
    width: "100%",
  },
});
