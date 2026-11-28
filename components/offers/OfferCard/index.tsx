import Image from "next/image";
import Link from "next/link";
import { Tag, ArrowRight } from "lucide-react";

import type { Product } from "@/data/products";

interface OfferCardProps {
  product: Product;
}

export default function OfferCard({ product }: OfferCardProps) {
  const discount =
    product.originalPrice > 0
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : 0;

  const savedAmount = product.originalPrice - product.price;

  const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;

  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/products/${product.slug}`} className="block">
        {/* Product Image */}
        <div className="relative flex h-48 items-center justify-center bg-gray-50 p-5 sm:h-56">
          {product.images?.[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-contain p-5 transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <Tag size={42} className="text-gray-300" />
            </div>
          )}

          {/* Discount Badge */}
          {discount > 0 && (
            <span className="absolute left-3 top-3 z-10 rounded-lg bg-green-600 px-3 py-1.5 text-xs font-bold text-white">
              {discount}% OFF
            </span>
          )}
        </div>

        {/* Product Details */}
        <div className="p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            {product.brand}
          </p>

          <h3 className="mt-2 line-clamp-2 min-h-12 font-semibold text-gray-800 transition group-hover:text-blue-600">
            {product.name}
          </h3>

          <p className="mt-1 text-xs text-gray-500">{product.category}</p>

          {/* Pricing */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-lg font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>

            {product.originalPrice > product.price && (
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {savedAmount > 0 && (
            <p className="mt-2 text-xs font-medium text-green-600">
              You save {formatPrice(savedAmount)}
            </p>
          )}
        </div>
      </Link>

      {/* View Offer */}
      <div className="px-4 pb-4">
        <Link
          href={`/products/${product.slug}`}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          View Offer
          <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
