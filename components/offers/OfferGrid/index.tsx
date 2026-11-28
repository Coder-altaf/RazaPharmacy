"use client";

import { useMemo, useState } from "react";
import { Tag } from "lucide-react";

import { products } from "@/data/products";
import OfferCard from "../OfferCard";

type SortOption = "discount" | "price-low" | "price-high";

export default function OfferGrid() {
  const [sortBy, setSortBy] = useState<SortOption>("discount");

  const offerProducts = useMemo(() => {
    const discountedProducts = products.filter(
      (product) =>
        product.originalPrice > product.price &&
        product.originalPrice > 0 &&
        product.price >= 0,
    );

    return [...discountedProducts].sort((a, b) => {
      if (sortBy === "price-low") {
        return a.price - b.price;
      }

      if (sortBy === "price-high") {
        return b.price - a.price;
      }

      const discountA = ((a.originalPrice - a.price) / a.originalPrice) * 100;

      const discountB = ((b.originalPrice - b.price) / b.originalPrice) * 100;

      return discountB - discountA;
    });
  }, [sortBy]);

  return (
    <section>
      {/* Header and Sorting */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-500">
          {offerProducts.length} discounted products available
        </p>

        {offerProducts.length > 0 && (
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-blue-500"
            aria-label="Sort offers"
          >
            <option value="discount">Highest Discount</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        )}
      </div>

      {/* Offers */}
      {offerProducts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-white px-5 py-16 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
            <Tag size={30} className="text-blue-600" />
          </div>

          <h2 className="text-xl font-bold text-gray-900">
            No Offers Available
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Special discounts will appear here when products are on sale.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {offerProducts.map((product) => (
            <OfferCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
