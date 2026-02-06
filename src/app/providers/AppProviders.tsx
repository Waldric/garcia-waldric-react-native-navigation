import React from 'react';
import { ThemeProvider } from '../../shared/theme/ThemeContext';
import { CartProvider } from '../../features/cart/context/CartContext';

interface AppProvidersProps {
  children: React.ReactNode;
}

export default function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider>
      <CartProvider>
        {children}
      </CartProvider>
    </ThemeProvider>
  );
}