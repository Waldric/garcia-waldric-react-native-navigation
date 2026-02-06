import type { ImageSourcePropType } from 'react-native';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  stock: number;
  imageUrl: ImageSourcePropType;
}

export interface CartState {
  items: CartItem[];
}