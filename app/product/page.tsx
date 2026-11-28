"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";

import { products } from "@/data/products";

import ProductFilter from "@/components/products//ProductFilter/index";
import ProductSort from "@/components/products/ProductSort";
import ProductGrid from "@/components/products/ProductGrid";

// Common Components
import Breadcrumb from "@/components/common/Breadcrumb";
import Badge from "@/components/common/Badge";
import EmptyState from "@/components/common/EmptyState";
import Button from "@/components/common/Button";

export default function ProductsPage() {
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(2500);
  const [sortBy, setSortBy] = useState("default");

  const categories = [...new Set(products.map((product) => product.category))];

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const categoryMatch = category === "All" || product.category === category;

      const priceMatch = product.price <= maxPrice;

      return categoryMatch && priceMatch;
    });

    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;

      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;

      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [category, maxPrice, sortBy]);

  const resetFilters = () => {
    setCategory("All");
    setMaxPrice(2500);
    setSortBy("default");
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <Breadcrumb items={[{ label: "Products" }]} />

        {/* Page Header */}
        <div className="mb-8">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge variant="success">Healthcare Collection</Badge>

            <Badge variant="info">Quality Products</Badge>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            All Healthcare Products
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
            Explore our healthcare and medical equipment collection. Find
            essential products for your everyday healthcare needs.
          </p>
        </div>

        {/* Product Count and Sort */}
        <div className="mb-6 flex flex-col justify-between gap-4 rounded-xl border border-gray-100 bg-white p-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-gray-600">
              Showing{" "}
              <strong className="text-gray-900">
                {filteredProducts.length}
              </strong>{" "}
              products
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Browse our healthcare collection
            </p>
          </div>

          <ProductSort sortBy={sortBy} onSortChange={setSortBy} />
        </div>

        {/* Products Layout */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[250px_1fr]">
          {/* Sidebar Filter */}
          <aside>
            <ProductFilter
              categories={categories}
              selectedCategory={category}
              onCategoryChange={setCategory}
              maxPrice={maxPrice}
              onPriceChange={setMaxPrice}
            />
          </aside>

          {/* Product Content */}
          <section className="min-w-0">
            {filteredProducts.length > 0 ? (
              <ProductGrid products={filteredProducts} />
            ) : (
              <EmptyState
                icon={<SlidersHorizontal size={34} />}
                title="No Products Found"
                description="We couldn't find any products matching your selected filters. Try changing your category or price range."
                actionLabel="Clear All Filters"
                onAction={resetFilters}
              />
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
