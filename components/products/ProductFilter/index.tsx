"use client";

import { SlidersHorizontal } from "lucide-react";

interface Props {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  maxPrice: number;
  onPriceChange: (price: number) => void;
}

export default function ProductFilter({
  categories,
  selectedCategory,
  onCategoryChange,
  maxPrice,
  onPriceChange,
}: Props) {
  return (
    <aside className="rounded-2xl border border-gray-100 bg-white p-5">
      <div className="flex items-center gap-2 border-b pb-4">
        <SlidersHorizontal size={19} />
        <h2 className="font-bold text-gray-900">Filters</h2>
      </div>

      <div className="mt-5">
        <h3 className="mb-3 font-semibold text-gray-800">Categories</h3>

        <div className="space-y-3">
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="radio"
              name="category"
              checked={selectedCategory === "All"}
              onChange={() => onCategoryChange("All")}
            />
            All Products
          </label>

          {categories.map((category) => (
            <label
              key={category}
              className="flex cursor-pointer items-center gap-2 text-sm text-gray-600"
            >
              <input
                type="radio"
                name="category"
                checked={selectedCategory === category}
                onChange={() => onCategoryChange(category)}
              />
              {category}
            </label>
          ))}
        </div>
      </div>

      <div className="mt-7 border-t pt-5">
        <div className="mb-3 flex justify-between">
          <h3 className="font-semibold text-gray-800">Maximum Price</h3>
          <span className="font-semibold text-blue-600">₹{maxPrice}</span>
        </div>

        <input
          type="range"
          min={0}
          max={2500}
          step={50}
          value={maxPrice}
          onChange={(e) => onPriceChange(Number(e.target.value))}
          className="w-full accent-blue-600"
        />

        <div className="mt-2 flex justify-between text-xs text-gray-400">
          <span>₹0</span>
          <span>₹2500</span>
        </div>
      </div>

      <button
        onClick={() => {
          onCategoryChange("All");
          onPriceChange(2500);
        }}
        className="mt-6 w-full rounded-xl border border-blue-600 py-2.5 text-sm font-semibold text-blue-600 hover:bg-blue-50"
      >
        Clear Filters
      </button>
    </aside>
  );
}
