import React from "react";
import { View, Pressable, Text, StyleSheet } from "react-native";
import { useTheme } from "../../../shared/theme/useTheme";

interface QuantityStepperProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  maxQuantity: number;
}

export default function QuantityStepper({
  quantity,
  onIncrease,
  onDecrease,
  maxQuantity,
}: QuantityStepperProps) {
  const { theme } = useTheme();
  const isMax = quantity >= maxQuantity;

  return (
    <View style={styles.container}>
      <Pressable
        onPress={onDecrease}
        style={({ pressed }) => [
          styles.button,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
          pressed && { opacity: 0.7 },
        ]}
      >
        <Text style={[styles.buttonText, { color: theme.colors.text }]}>−</Text>
      </Pressable>

      <Text style={[styles.quantity, { color: theme.colors.text }]}>
        {quantity}
      </Text>

      <Pressable
        onPress={onIncrease}
        disabled={isMax}
        style={({ pressed }) => [
          styles.button,
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
          },
          isMax && styles.disabledButton,
          pressed && !isMax && { opacity: 0.7 },
        ]}
      >
        <Text
          style={[
            styles.buttonText,
            { color: theme.colors.text },
            isMax && { color: theme.colors.textSecondary },
          ]}
        >
          +
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  button: {
    width: 36,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: "600",
  },
  quantity: {
    fontSize: 18,
    fontWeight: "600",
    minWidth: 30,
    textAlign: "center",
  },
});
