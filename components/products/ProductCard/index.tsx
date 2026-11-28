"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "react-hot-toast";

import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

import WishlistButton from "@/components/products/WishlistButton";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { addToCart, cartItems } = useCart();

  const [added, setAdded] = useState(false);

  // Discount Calculation
  const discount =
    product.originalPrice > product.price && product.originalPrice > 0
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : 0;

  // Add to Cart Function
  const handleAddToCart = () => {
    if (product.stock <= 0) {
      toast.error("Product is out of stock!");
      return;
    }

    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      toast.error("Already added to cart!");
      return;
    }

    addToCart(product);

    setAdded(true);

    toast.success("Product added to cart!");

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-xl">
      {/* Product Image */}
      <div className="relative h-52 bg-gray-50 p-5">
        {/* Featured Badge */}
        {product.featured && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            Featured
          </span>
        )}

        {/* Discount Badge */}
        {discount > 0 && (
          <span className="absolute right-3 top-3 z-10 rounded-full bg-red-50 px-2 py-1 text-xs font-bold text-red-600">
            {discount}% OFF
          </span>
        )}

        {/* Product Image */}
        <Image
          src={product.images?.[0] || "/images/placeholder.png"}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-5 transition duration-300 group-hover:scale-105"
        />

        {/* Common Wishlist Button */}
        <div className="absolute bottom-3 right-3 z-20">
          <WishlistButton product={product} />
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4">
        {/* Brand */}
        <p className="text-xs font-medium text-green-700">{product.brand}</p>

        {/* Product Name */}
        <Link href={`/product/${product.slug}`}>
          <h3 className="mt-1 min-h-12 font-semibold text-gray-800 hover:text-blue-600">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1 text-sm">
          <Star size={15} className="fill-yellow-400 text-yellow-400" />

          <span className="font-semibold">{product.rating}</span>

          <span className="text-gray-400">({product.reviews} reviews)</span>
        </div>

        {/* Price */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-lg font-bold text-gray-900">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          {product.originalPrice > product.price && (
            <span className="text-sm text-gray-400 line-through">
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {/* Stock */}
        <p
          className={`mt-2 text-xs font-medium ${
            product.stock > 0 ? "text-green-600" : "text-red-500"
          }`}
        >
          {product.stock > 0 ? `${product.stock} available` : "Out of Stock"}
        </p>

        {/* Add to Cart */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={product.stock <= 0}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white transition ${
            product.stock <= 0
              ? "cursor-not-allowed bg-gray-400"
              : added
                ? "bg-green-600"
                : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {product.stock <= 0 ? (
            "Out of Stock"
          ) : added ? (
            <>
              <Check size={17} />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart size={17} />
              Add to Cart
            </>
          )}
        </button>

        {/* View Details */}
        <Link
          href={`/product/${product.slug}`}
          className="mt-2 flex w-full items-center justify-center rounded-xl border border-blue-200 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
