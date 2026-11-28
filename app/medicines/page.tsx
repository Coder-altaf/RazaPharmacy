"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Pill, ArrowUpDown, ShoppingBag, Heart } from "lucide-react";
import toast from "react-hot-toast";

import { products } from "@/data/products";
import { useWishlist } from "@/context/WishlistContext";

import Breadcrumb from "@/components/common/Breadcrumb";
import Badge from "@/components/common/Badge";
import Input from "@/components/common/Input";
import EmptyState from "@/components/common/EmptyState";

export default function MedicinesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const { addToWishlist, isInWishlist } = useWishlist();

  const categories = [...new Set(products.map((product) => product.category))];

  const filteredMedicines = useMemo(() => {
    let result = products.filter((product) => {
      const searchMatch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase()) ||
        (product.brand || "").toLowerCase().includes(search.toLowerCase());

      const categoryMatch = category === "All" || product.category === category;

      return searchMatch && categoryMatch;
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
  }, [search, category, sortBy]);

  const handleWishlist = (product: (typeof products)[number]) => {
    if (isInWishlist(product.id)) {
      toast.error("Already in wishlist!");
      return;
    }

    addToWishlist(product);
    toast.success("Added to wishlist!");
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setSortBy("default");
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: "Medicines" }]} />

        {/* Header */}
        <section className="mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-green-700 to-emerald-500 px-6 py-10 text-white sm:px-10">
          <div className="max-w-2xl">
            <Badge variant="success" className="bg-white text-green-700">
              Mediheal Pharmacy
            </Badge>

            <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Medicines & Healthcare
            </h1>

            <p className="mt-3 text-sm leading-7 text-green-50 sm:text-base">
              Explore our healthcare product collection. Find products for your
              everyday healthcare needs.
            </p>
          </div>
        </section>

        {/* Search and Filters */}
        <section className="mb-6 rounded-2xl border border-gray-100 bg-white p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_220px]">
            <Input
              type="search"
              placeholder="Search medicines, brands or categories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              leftIcon={<Search size={19} />}
            />

            <div className="relative">
              <ArrowUpDown
                size={17}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full appearance-none rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-3 text-sm outline-none focus:border-green-600"
              >
                <option value="default">Default Sorting</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
          </div>

          {/* Categories */}
          <div className="mt-5">
            <p className="mb-3 text-sm font-semibold text-gray-700">
              Browse Categories
            </p>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCategory("All")}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  category === "All"
                    ? "bg-green-700 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-700"
                }`}
              >
                All
              </button>

              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    category === item
                      ? "bg-green-700 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-700"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Product Count */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Available Medicines
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Showing {filteredMedicines.length} products
            </p>
          </div>

          <Badge variant="success">{filteredMedicines.length} Products</Badge>
        </div>

        {/* Medicine Grid */}
        {filteredMedicines.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {filteredMedicines.map((product) => {
              const saved = isInWishlist(product.id);

              return (
                <div
                  key={product.id}
                  className="group overflow-hidden rounded-xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Product Image */}
                  <div className="relative">
                    <Link href={`/medicines/${product.slug}`} className="block">
                      <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-gray-50 p-4">
                        {product.images?.[0] ? (
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            loading="lazy"
                            className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <Pill size={55} className="text-green-200" />
                        )}

                        {product.prescriptionRequired && (
                          <span className="absolute left-2 top-2">
                            <Badge variant="warning" size="sm">
                              Rx Required
                            </Badge>
                          </span>
                        )}

                        {product.originalPrice &&
                          product.originalPrice > product.price && (
                            <span className="absolute right-2 top-2">
                              <Badge variant="danger" size="sm">
                                {Math.round(
                                  ((product.originalPrice - product.price) /
                                    product.originalPrice) *
                                    100,
                                )}
                                % OFF
                              </Badge>
                            </span>
                          )}
                      </div>
                    </Link>

                    {/* Wishlist Heart */}
                    <button
                      type="button"
                      onClick={() => handleWishlist(product)}
                      aria-label={
                        saved ? "Already in wishlist" : "Add to wishlist"
                      }
                      title={saved ? "Already in wishlist" : "Add to wishlist"}
                      className={`absolute right-3 top-12 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110 ${
                        saved
                          ? "text-red-500"
                          : "text-gray-500 hover:text-red-500"
                      }`}
                    >
                      <Heart size={19} fill={saved ? "currentColor" : "none"} />
                    </button>
                  </div>

                  {/* Product Details */}
                  <Link
                    href={`/medicines/${product.slug}`}
                    className="block p-3 sm:p-4"
                  >
                    <p className="text-xs font-medium text-green-700">
                      {product.category}
                    </p>

                    <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-bold text-gray-900 group-hover:text-green-700">
                      {product.name}
                    </h3>

                    {product.brand && (
                      <p className="mt-1 truncate text-xs text-gray-500">
                        {product.brand}
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-base font-bold text-gray-900">
                        ₹{product.price}
                      </span>

                      {product.originalPrice &&
                        product.originalPrice > product.price && (
                          <span className="text-xs text-gray-400 line-through">
                            ₹{product.originalPrice}
                          </span>
                        )}
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      {product.stock > 0 ? (
                        <Badge variant="success" size="sm">
                          In Stock
                        </Badge>
                      ) : (
                        <Badge variant="danger" size="sm">
                          Out of Stock
                        </Badge>
                      )}

                      <ShoppingBag size={18} className="text-green-700" />
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        ) : (
          <EmptyState
            icon={<Pill size={36} />}
            title="No Medicines Found"
            description="Try another medicine name or change your selected category."
            actionLabel="Clear Filters"
            onAction={resetFilters}
          />
        )}
      </div>
    </main>
  );
}
