import { Theme } from "./theme.types";

export const lightTheme: Theme = {
  colors: {
    primary: "#314653",
    background: "#E6EEF1",
    card: "#F2F2F7",
    text: "#000000",
    textSecondary: "#6B6B6B",
    border: "#C6C6C8",
    success: "#34C759",
    error: "#FF3B30",
    warning: "#FF9500",
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
  },
  fontSize: {
    sm: 12,
    md: 16,
    lg: 20,
    xl: 24,
  },
};

export const darkTheme: Theme = {
  colors: {
    primary: "#4FA3A5",
    background: "#000000",
    card: "#272727",
    text: "#FFFFFF",
    textSecondary: "#AEAEB2",
    border: "#38383A",
    success: "#30D158",
    error: "#FF453A",
    warning: "#FF9F0A",
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
  },
  fontSize: {
    sm: 12,
    md: 16,
    lg: 20,
    xl: 24,
  },
};
