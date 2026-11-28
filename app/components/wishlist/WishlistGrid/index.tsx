"use client";

import Link from "next/link";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

import WishlistItem from "../WishlistItem";

import type { Product } from "@/data/products";

import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export default function WishlistGrid() {
  const {
    wishlistItems,
    wishlistCount,
    isLoaded,
    removeFromWishlist,
    clearWishlist,
  } = useWishlist();

  const { addToCart } = useCart();

  // Remove Product
  const handleRemove = (id: Product["id"]) => {
    removeFromWishlist(id);
    toast.success("Product removed from wishlist");
  };

  // Clear Wishlist
  const handleClearWishlist = () => {
    clearWishlist();
    toast.success("Wishlist cleared successfully");
  };

  // Add Product to Cart
  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast.success("Product added to cart");
  };

  // Loading State
  if (!isLoaded) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-2xl border border-gray-100 bg-white p-4"
          >
            <div className="mb-4 aspect-square rounded-xl bg-gray-100" />
            <div className="mb-3 h-4 w-3/4 rounded bg-gray-100" />
            <div className="mb-3 h-4 w-1/2 rounded bg-gray-100" />
            <div className="h-10 rounded-lg bg-gray-100" />
          </div>
        ))}
      </div>
    );
  }

  // Empty Wishlist
  if (wishlistItems.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-200 bg-white px-5 py-16 text-center">
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
          <Heart size={36} className="text-blue-600" />
        </div>

        <h2 className="text-xl font-bold text-gray-900">
          Your Wishlist is Empty
        </h2>

        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
          Save your favourite medicines and healthcare products here for later.
        </p>

        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          <ShoppingBag size={18} />
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-gray-500">
          {wishlistCount} saved {wishlistCount === 1 ? "product" : "products"}
        </p>

        <button
          type="button"
          onClick={handleClearWishlist}
          className="inline-flex items-center gap-2 text-sm font-semibold text-red-600 transition hover:text-red-700"
        >
          <Trash2 size={16} />
          Clear Wishlist
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {wishlistItems.map((product) => (
          <WishlistItem
            key={product.id}
            product={product}
            onRemove={handleRemove}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </section>
  );
}
