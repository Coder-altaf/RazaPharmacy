"use client";

interface Props {
  sortBy: string;
  onSortChange: (value: string) => void;
}

export default function ProductSort({ sortBy, onSortChange }: Props) {
  return (
    <div className="flex items-center gap-3">
      <label
        htmlFor="product-sort"
        className="whitespace-nowrap text-sm text-gray-600"
      >
        Sort By:
      </label>

      <select
        id="product-sort"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
      >
        <option value="default">Recommended</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="rating">Top Rated</option>
        <option value="name">Name: A to Z</option>
      </select>
    </div>
  );
}
