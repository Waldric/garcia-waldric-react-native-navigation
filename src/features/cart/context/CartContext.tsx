import React, { createContext, useReducer, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CartItem, CartState } from "../types/cart.types";
import { Product } from "../../products/types/product.types";
import type { ImageSourcePropType } from "react-native";

interface CartContextType {
  cart: CartState;
  addToCart: (product: Product) => void;
  increaseQuantity: (productId: string) => void;
  decreaseQuantity: (productId: string) => void;
  clearCart: () => void;
}

export const CartContext = createContext<CartContextType | undefined>(
  undefined,
);

type CartAction =
  | { type: "ADD_TO_CART"; payload: Product }
  | { type: "INCREASE_QUANTITY"; payload: string }
  | { type: "DECREASE_QUANTITY"; payload: string }
  | { type: "CLEAR_CART" }
  | { type: "LOAD_CART"; payload: CartItem[] };

const CART_STORAGE_KEY = "@shopping_cart_items";

const toImageSource = (imageUrl: Product["imageUrl"]): ImageSourcePropType => {
  return typeof imageUrl === "string" ? { uri: imageUrl } : imageUrl;
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id,
      );

      if (existingItem) {
        if (existingItem.quantity >= existingItem.stock) {
          return state;
        }
        return {
          items: state.items.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      }

      const newItem: CartItem = {
        id: action.payload.id,
        name: action.payload.name,
        price: action.payload.price,
        quantity: 1,
        stock: action.payload.stock,
        imageUrl: toImageSource(action.payload.imageUrl),
      };

      return {
        items: [...state.items, newItem],
      };
    }

    case "INCREASE_QUANTITY": {
      return {
        items: state.items.map((item) =>
          item.id === action.payload && item.quantity < item.stock
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      };
    }

    case "DECREASE_QUANTITY": {
      return {
        items: state.items
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
          .filter((item) => item.quantity > 0),
      };
    }

    case "CLEAR_CART": {
      return { items: [] };
    }

    case "LOAD_CART": {
      return { items: action.payload };
    }

    default:
      return state;
  }
}

interface CartProviderProps {
  children: React.ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [cart, dispatch] = useReducer(cartReducer, { items: [] });

  useEffect(() => {
    loadCart();
  }, []);

  useEffect(() => {
    saveCart();
  }, [cart]);

  const loadCart = async () => {
    try {
      const savedCart = await AsyncStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const items: CartItem[] = JSON.parse(savedCart);
        dispatch({ type: "LOAD_CART", payload: items });
      }
    } catch (error) {
      console.error("Failed to load cart:", error);
    }
  };

  const saveCart = async () => {
    try {
      await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart.items));
    } catch (error) {
      console.error("Failed to save cart:", error);
    }
  };

  const addToCart = (product: Product) => {
    if (product.price <= 0 || product.stock <= 0) {
      return;
    }
    dispatch({ type: "ADD_TO_CART", payload: product });
  };

  const increaseQuantity = (productId: string) => {
    dispatch({ type: "INCREASE_QUANTITY", payload: productId });
  };

  const decreaseQuantity = (productId: string) => {
    dispatch({ type: "DECREASE_QUANTITY", payload: productId });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
