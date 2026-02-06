import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../../../shared/theme/useTheme";
import { formatCurrency } from "../../../shared/utils/currency";

interface CartTotalsProps {
  total: number;
}

export default function CartTotals({ total }: CartTotalsProps) {
  const { theme } = useTheme();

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
      <Text style={[styles.label, { color: theme.colors.text }]}>Total</Text>
      <Text style={[styles.amount, { color: theme.colors.primary }]}>
        {formatCurrency(total)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  label: {
    fontSize: 18,
    fontWeight: "600",
  },
  amount: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
