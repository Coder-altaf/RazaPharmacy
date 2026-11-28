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

interface WishlistContextType {
  wishlistItems: Product[];
  wishlistCount: number;
  isLoaded: boolean;
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: Product["id"]) => void;
  isInWishlist: (productId: Product["id"]) => boolean;
  toggleWishlist: (product: Product) => void;
  clearWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(
  undefined,
);

const getStorageKey = (userId: number | string | undefined) =>
  userId ? `mediheal-wishlist-${userId}` : "mediheal-wishlist-guest";

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user, isLoading: authLoading } = useAuth();

  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);

  const storageKey = getStorageKey(user?.id);
  const isLoaded = !authLoading && loadedKey === storageKey;

  // Load the current logged-in user's wishlist
  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      setWishlistItems([]);
      setLoadedKey(storageKey);
      return;
    }

    try {
      const savedWishlist = localStorage.getItem(storageKey);

      if (savedWishlist) {
        const parsed: unknown = JSON.parse(savedWishlist);
        setWishlistItems(Array.isArray(parsed) ? (parsed as Product[]) : []);
      } else {
        setWishlistItems([]);
      }
    } catch (error) {
      console.error("Unable to load wishlist:", error);
      setWishlistItems([]);
    }

    setLoadedKey(storageKey);
  }, [authLoading, user?.id, storageKey]);

  // Save only to the current user's wishlist
  useEffect(() => {
    if (!isLoaded || !user) return;

    try {
      localStorage.setItem(storageKey, JSON.stringify(wishlistItems));
    } catch (error) {
      console.error("Unable to save wishlist:", error);
    }
  }, [wishlistItems, isLoaded, storageKey, user]);

  const addToWishlist = (product: Product) => {
    if (!isLoaded || !user) return;

    setWishlistItems((currentItems) => {
      if (currentItems.some((item) => item.id === product.id)) {
        return currentItems;
      }

      return [...currentItems, product];
    });
  };

  const removeFromWishlist = (productId: Product["id"]) => {
    if (!isLoaded || !user) return;

    setWishlistItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId),
    );
  };

  const isInWishlist = (productId: Product["id"]) =>
    wishlistItems.some((item) => item.id === productId);

  const toggleWishlist = (product: Product) => {
    if (!isLoaded || !user) return;

    setWishlistItems((currentItems) => {
      const exists = currentItems.some((item) => item.id === product.id);

      return exists
        ? currentItems.filter((item) => item.id !== product.id)
        : [...currentItems, product];
    });
  };

  const clearWishlist = () => {
    if (!isLoaded || !user) return;
    setWishlistItems([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount: wishlistItems.length,
        isLoaded,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        toggleWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error("useWishlist must be used inside WishlistProvider");
  }

  return context;
}
