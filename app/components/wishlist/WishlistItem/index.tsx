"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";

import type { Product } from "@/data/products";

interface WishlistItemProps {
  product: Product;
  onRemove: (id: Product["id"]) => void;
  onAddToCart: (product: Product) => void;
}

export default function WishlistItem({
  product,
  onRemove,
  onAddToCart,
}: WishlistItemProps) {
  const discount =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : 0;

  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Product Image */}
      <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gray-50 p-5">
        {product.images?.[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, 25vw"
            className="object-contain p-5 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <Heart className="h-12 w-12 text-gray-300" />
        )}

        {/* Discount */}
        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-md bg-green-100 px-2 py-1 text-xs font-bold text-green-700">
            {discount}% OFF
          </span>
        )}

        {/* Remove Button */}
        <button
          type="button"
          onClick={() => onRemove(product.id)}
          aria-label={`Remove ${product.name} from wishlist`}
          className="absolute right-3 top-3 rounded-full bg-white p-2 text-red-500 shadow-sm transition hover:bg-red-50"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {/* Product Details */}
      <div className="p-4">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-400">
          {product.brand}
        </p>

        <Link
          href={`/products/${product.slug}`}
          className="line-clamp-2 min-h-12 font-semibold text-gray-800 transition hover:text-blue-600"
        >
          {product.name}
        </Link>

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

        {/* Action Buttons */}
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <ShoppingBag size={17} />
            Add to Cart
          </button>

          <button
            type="button"
            onClick={() => onRemove(product.id)}
            aria-label={`Remove ${product.name} from wishlist`}
            className="flex items-center justify-center rounded-xl border border-red-100 px-3 text-red-600 transition hover:bg-red-50"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
