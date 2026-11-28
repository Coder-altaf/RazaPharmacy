"use client";

import { Suspense, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, PackageSearch, ArrowRight, Star } from "lucide-react";

import { products } from "@/data/products";

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function SearchContent() {
  const searchParams = useSearchParams();

  const query = searchParams.get("q")?.trim() || "";
  const category = createSlug(searchParams.get("category") || "all");

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.toLowerCase();

    const categoryMap: Record<string, string[]> = {
      all: [],
      home: [],
      medicines: ["medicine", "medicines"],
      "personal-care": ["personal-care"],
      "diabetic-care": ["diabetic-care"],
      "medical-devices": ["medical-devices", "medical-equipment"],
      "medical-equipment": ["medical-equipment", "medical-devices"],
      "baby-care": ["baby-care"],
      healthcare: ["healthcare"],
      "first-aid": ["first-aid"],
    };

    const allowedCategories = categoryMap[category] ?? [category];

    return products.filter((product) => {
      const searchableText = [
        product.name,
        product.brand,
        product.category,
        product.description,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesQuery =
        !normalizedQuery || searchableText.includes(normalizedQuery);

      const productCategory = createSlug(product.category);

      const matchesCategory =
        category === "all" ||
        category === "home" ||
        allowedCategories.includes(productCategory);

      return matchesQuery && matchesCategory;
    });
  }, [query, category]);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-emerald-600">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-900">Search</span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Search Products
          </h1>

          {query && (
            <p className="mt-2 text-gray-600">
              Results for{" "}
              <span className="font-semibold text-gray-900">
                &quot;{query}&quot;
              </span>
            </p>
          )}

          <p className="mt-2 text-sm text-gray-500">
            {filteredProducts.length} products found
          </p>
        </div>

        <div className="mb-8 flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Search size={20} />
          </div>

          <div>
            <p className="font-medium text-gray-900">
              {query || "All products"}
            </p>
            <p className="text-sm text-gray-500">
              Explore healthcare and pharmacy products
            </p>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {filteredProducts.map((product) => {
              const discount =
                product.originalPrice > product.price
                  ? Math.round(
                      ((product.originalPrice - product.price) /
                        product.originalPrice) *
                        100,
                    )
                  : 0;

              return (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
                >
                  <div className="relative flex h-48 items-center justify-center bg-gray-50 p-4 sm:h-56">
                    {discount > 0 && (
                      <span className="absolute left-3 top-3 rounded-md bg-emerald-600 px-2 py-1 text-xs font-bold text-white">
                        {discount}% OFF
                      </span>
                    )}

                    {product.images?.[0] ? (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <PackageSearch size={48} className="text-gray-300" />
                    )}
                  </div>

                  <div className="p-4">
                    <p className="mb-1 text-xs text-emerald-600">
                      {product.brand}
                    </p>

                    <h2 className="line-clamp-2 min-h-10 text-sm font-semibold text-gray-900">
                      {product.name}
                    </h2>

                    <p className="mt-1 text-xs text-gray-500">
                      {product.category}
                    </p>

                    <div className="mt-2 flex items-center gap-1 text-xs text-amber-500">
                      <Star size={13} fill="currentColor" />
                      <span className="font-medium">{product.rating}</span>
                      <span className="text-gray-400">({product.reviews})</span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-base font-bold text-gray-900">
                        {formatPrice(product.price)}
                      </span>

                      {product.originalPrice > product.price && (
                        <span className="text-xs text-gray-400 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                      <span className="text-xs font-medium text-emerald-600">
                        View Product
                      </span>

                      <ArrowRight
                        size={16}
                        className="text-emerald-600 transition-transform group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-3xl border border-gray-200 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
              <PackageSearch size={30} className="text-gray-400" />
            </div>

            <h2 className="mt-5 text-xl font-semibold text-gray-900">
              No products found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              {query
                ? `We couldn't find any products for "${query}". Try a different search.`
                : "No products are available in this category yet."}
            </p>

            <Link
              href="/categories"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Browse Categories
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
          <p className="text-sm text-gray-500">Loading products...</p>
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
