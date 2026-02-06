import { CartItem } from '../types/cart.types';

export function calculateItemTotal(item: CartItem): number {
  return item.price * item.quantity;
}

export function calculateCartTotal(items: CartItem[]): number {
  return items.reduce((total, item) => total + calculateItemTotal(item), 0);
}

export function getTotalItemCount(items: CartItem[]): number {
  return items.reduce((count, item) => count + item.quantity, 0);
}