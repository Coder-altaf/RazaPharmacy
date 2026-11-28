"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Product } from "@/data/products";
import { useAuth } from "@/context/AuthContext";

export interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  isLoaded: boolean;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: Product["id"]) => void;
  updateQuantity: (productId: Product["id"], quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const getStorageKey = (userId: number | string | undefined) =>
  userId ? `mediheal-cart-${userId}` : "mediheal-cart-guest";

export function CartProvider({ children }: { children: ReactNode }) {
  const { user, isLoading: authLoading } = useAuth();

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);

  const storageKey = getStorageKey(user?.id);
  const isLoaded = !authLoading && loadedKey === storageKey;

  // Load current user's cart
  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      setCartItems([]);
      setLoadedKey(storageKey);
      return;
    }

    try {
      const savedCart = localStorage.getItem(storageKey);

      if (savedCart) {
        const parsed: unknown = JSON.parse(savedCart);

        if (Array.isArray(parsed)) {
          setCartItems(
            parsed.filter(
              (item): item is CartItem =>
                item !== null &&
                typeof item === "object" &&
                "id" in item &&
                "quantity" in item &&
                typeof item.quantity === "number" &&
                item.quantity > 0,
            ),
          );
        } else {
          setCartItems([]);
        }
      } else {
        setCartItems([]);
      }
    } catch (error) {
      console.error("Unable to load cart:", error);
      setCartItems([]);
    }

    setLoadedKey(storageKey);
  }, [authLoading, user?.id, storageKey]);

  // Save cart only for the current user
  useEffect(() => {
    if (!isLoaded || !user) return;

    try {
      localStorage.setItem(storageKey, JSON.stringify(cartItems));
    } catch (error) {
      console.error("Unable to save cart:", error);
    }
  }, [cartItems, isLoaded, storageKey, user]);

  const addToCart = (product: Product) => {
    if (!isLoaded || !user) return;

    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        return currentItems;
      }

      return [...currentItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: Product["id"]) => {
    if (!isLoaded || !user) return;

    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId),
    );
  };

  const updateQuantity = (productId: Product["id"], quantity: number) => {
    if (!isLoaded || !user) return;

    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item,
      ),
    );
  };

  const clearCart = () => {
    if (!isLoaded || !user) return;
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        isLoaded,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
