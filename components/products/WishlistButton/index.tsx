"use client";

import { Heart } from "lucide-react";
import toast from "react-hot-toast";

import type { Product } from "@/data/products";
import { useWishlist } from "@/context/WishlistContext";

interface WishlistButtonProps {
  product: Product;
  className?: string;
}

export default function WishlistButton({
  product,
  className = "",
}: WishlistButtonProps) {
  const { addToWishlist, isInWishlist, isLoaded } = useWishlist();

  const isSaved = isInWishlist(product.id);

  const handleWishlist = () => {
    if (!isLoaded) return;

    if (isSaved) {
      toast.error("Already in wishlist!");
      return;
    }

    addToWishlist(product);
    toast.success("Added to wishlist!");
  };

  return (
    <button
      type="button"
      onClick={handleWishlist}
      disabled={!isLoaded}
      aria-label={isSaved ? "Already in wishlist" : "Add to wishlist"}
      title={isSaved ? "Already in wishlist" : "Add to wishlist"}
      className={`flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition-all hover:scale-110 disabled:cursor-not-allowed disabled:opacity-60 ${
        isSaved ? "text-red-500" : "text-gray-500 hover:text-red-500"
      } ${className}`}
    >
      <Heart
        size={20}
        strokeWidth={2}
        fill={isSaved ? "currentColor" : "none"}
      />
    </button>
  );
}
