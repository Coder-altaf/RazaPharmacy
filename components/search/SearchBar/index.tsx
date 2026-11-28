"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, X, PackageSearch, ArrowRight } from "lucide-react";

import { products } from "@/data/products";

interface SearchBarProps {
  className?: string;
}

export default function SearchBar({ className = "" }: SearchBarProps) {
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  // Filter actual products while typing
  const filteredProducts = useMemo(() => {
    const searchText = query.trim().toLowerCase();

    if (!searchText) return [];

    return products
      .filter((product) => {
        const searchableText = [
          product.name,
          product.brand,
          product.category,
          product.description,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(searchText);
      })
      .slice(0, 6);
  }, [query]);

  // Search submit
  const handleSearch = (e?: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault();

    const searchQuery = query.trim();

    if (!searchQuery) return;

    setIsFocused(false);

    router.push(
      `/search?${new URLSearchParams({
        q: searchQuery,
        category: "all",
      }).toString()}`,
    );
  };

  // Clear input
  const clearSearch = () => {
    setQuery("");
    setIsFocused(true);
  };

  return (
    <div className={`relative w-full ${className}`}>
      {/* Search Form */}
      <form
        onSubmit={handleSearch}
        className={`flex h-12 items-center gap-3 rounded-xl border bg-gray-50 px-4 transition ${
          isFocused
            ? "border-emerald-600 bg-white ring-4 ring-emerald-50"
            : "border-gray-200 hover:border-gray-300"
        }`}
      >
        <Search size={20} className="shrink-0 text-gray-500" />

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          placeholder="Search medicines, healthcare products..."
          aria-label="Search medicines and products"
          autoComplete="off"
          className="h-full min-w-0 flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
        />

        {query && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Clear search"
            className="rounded-full p-1 text-gray-400 transition hover:bg-gray-200 hover:text-gray-700"
          >
            <X size={17} />
          </button>
        )}

        <button
          type="submit"
          aria-label="Search"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white transition hover:bg-emerald-700"
        >
          <Search size={17} />
        </button>
      </form>

      {/* Search Suggestions */}
      {isFocused && query.trim() && (
        <div
          onMouseDown={(e) => e.preventDefault()}
          className="absolute left-0 right-0 top-full z-[100] mt-2 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl"
        >
          {filteredProducts.length > 0 ? (
            <>
              <div className="border-b border-gray-100 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Search Suggestions
                </p>
              </div>

              <div className="max-h-96 overflow-y-auto">
                {filteredProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    onClick={() => setIsFocused(false)}
                    className="flex items-center gap-3 border-b border-gray-50 p-3 transition hover:bg-emerald-50"
                  >
                    {/* Product Image */}
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gray-50">
                      {product.images?.[0] ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-full w-full rounded-xl object-contain"
                        />
                      ) : (
                        <PackageSearch size={23} className="text-gray-400" />
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-sm font-semibold text-gray-800">
                        {product.name}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {product.category}
                      </p>
                    </div>

                    <ArrowRight size={16} className="shrink-0 text-gray-400" />
                  </Link>
                ))}
              </div>

              {/* View All Results */}
              <button
                type="button"
                onClick={() => handleSearch()}
                className="flex w-full items-center justify-center gap-2 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
              >
                View All Search Results
                <ArrowRight size={16} />
              </button>
            </>
          ) : (
            <div className="px-5 py-8 text-center">
              <PackageSearch size={30} className="mx-auto text-gray-300" />

              <p className="mt-3 text-sm font-semibold text-gray-700">
                No products found
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Try another medicine or product name.
              </p>

              <button
                type="button"
                onClick={() => handleSearch()}
                className="mt-4 text-sm font-semibold text-emerald-600 hover:text-emerald-700"
              >
                Search anyway
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
