import React from "react";
import { FlatList, ListRenderItem, Text, View, StyleSheet } from "react-native";
import { Product } from "../types/product.types";
import ProductCard from "./ProductCard";
import { useTheme } from "../../../shared/theme/useTheme";

interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export default function ProductList({
  products,
  onAddToCart,
}: ProductListProps) {
  const { theme } = useTheme();

  const renderItem: ListRenderItem<Product> = ({ item }) => (
    <ProductCard product={item} onAddToCart={onAddToCart} />
  );

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
        All Products
      </Text>
      <Text
        style={[styles.headerSubtitle, { color: theme.colors.textSecondary }]}
      >
        {products.length} items available
      </Text>
    </View>
  );

  return (
    <FlatList
      data={products}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      ListHeaderComponent={renderHeader}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
  },
  headerContainer: {
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
  },
});
