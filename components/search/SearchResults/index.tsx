
"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";

import type { Product } from "@/data/products";

interface SearchResultsProps {
  query: string;
  products: Product[];
  selectedCategory?: string;
  onClose: () => void;
}

const categoryMap: Record<string, string[]> = {
  medicines: ["medicine", "medicines"],
  "personal-care": ["personal care"],
  "diabetic-care": ["diabetic care"],
  "medical-devices": ["medical equipment", "medical devices"],
  "baby-care": ["baby care"],
  healthcare: ["healthcare"],
};

function normalizeText(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export default function SearchResults({
  query,
  products,
  selectedCategory = "all",
  onClose,
}: SearchResultsProps) {
  const normalizedQuery = normalizeText(query);

  const filteredProducts = products.filter((product) => {
    const searchableText = normalizeText(
      `${product.name} ${product.brand} ${product.category}`
    );

    const matchesQuery =
      !normalizedQuery || searchableText.includes(normalizedQuery);

    const allowedCategories = categoryMap[selectedCategory];

    const normalizedProductCategory = normalizeText(product.category);

    const matchesCategory =
      selectedCategory === "all" ||
      (!!allowedCategories &&
        allowedCategories.includes(normalizedProductCategory));

    return matchesQuery && matchesCategory;
  });

  if (!normalizedQuery) return null;

  return (
    <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-gray-800">
            Search Results
          </p>

          <p className="text-xs text-gray-500">
            Results for &quot;{query}&quot;
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close search results"
          className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100"
        >
          <X size={18} />
        </button>
      </div>

      {/* Product Results */}
      {filteredProducts.length > 0 ? (
        <div className="max-h-[380px] overflow-y-auto p-2">
          {filteredProducts.map((product) => {
            const image = product.images?.[0];

            return (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                onClick={onClose}
                className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-emerald-50"
              >
                {/* Product Image */}
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-gray-50">
                  {image ? (
                    <Image
                      src={image}
                      alt={product.name}
                      fill
                      sizes="56px"
                      className="object-contain p-1"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Search size={20} className="text-gray-300" />
                    </div>
                  )}
                </div>

                {/* Product Details */}
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-gray-800">
                    {product.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {product.category} • {product.brand}
                  </p>

                  <p className="mt-1 text-sm font-bold text-emerald-700">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                </div>

                <Search
                  size={17}
                  className="shrink-0 text-gray-400"
                />
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="px-4 py-10 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
            <Search size={22} className="text-gray-400" />
          </div>

          <h3 className="font-semibold text-gray-800">
            No products found
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Try another product name or select a different category.
          </p>
        </div>
      )}
    </div>
  );
}
