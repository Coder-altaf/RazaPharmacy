"use client";

import Image from "next/image";
import Link from "next/link";

import { Heart, ShoppingBag, Trash2, ArrowRight, Package } from "lucide-react";

import toast from "react-hot-toast";

import { useWishlist } from "@/context/WishlistContext";

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist, clearWishlist, isLoaded } =
    useWishlist();

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-slate-50 px-3 py-12 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl animate-pulse">
          <div className="mb-8 h-8 w-48 rounded bg-slate-200" />
          <div className="h-40 rounded-2xl bg-slate-200" />
        </div>
      </main>
    );
  }

  const handleRemove = (id: number, name: string) => {
    removeFromWishlist(id);
    toast.success(`${name} removed from wishlist`);
  };

  const handleClearWishlist = () => {
    clearWishlist();
    toast.success("Wishlist cleared successfully!");
  };

  return (
    <main className="min-h-screen bg-slate-50 px-3 py-7 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8 sm:gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs text-slate-500 sm:text-sm">
              <Link href="/" className="hover:text-blue-600">
                Home
              </Link>
              <span>/</span>
              <span className="text-slate-800">Wishlist</span>
            </div>

            <h1 className="flex items-center gap-2 text-xl font-bold text-slate-900 sm:gap-3 sm:text-3xl">
              <Heart className="fill-red-500 text-red-500" size={25} />
              My Wishlist
            </h1>

            <p className="mt-1.5 text-xs text-slate-500 sm:mt-2 sm:text-sm">
              Your saved medicines and healthcare products.
            </p>
          </div>

          {wishlistItems.length > 0 && (
            <button
              type="button"
              onClick={handleClearWishlist}
              className="flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-500 transition hover:bg-red-50 sm:gap-2 sm:rounded-xl sm:px-4 sm:py-2.5 sm:text-sm"
            >
              <Trash2 size={15} />
              Clear Wishlist
            </button>
          )}
        </div>

        {/* Wishlist Count */}
        <div className="mb-5 rounded-xl border border-blue-100 bg-blue-50 p-3 sm:mb-6 sm:p-4">
          <p className="text-xs font-medium text-blue-800 sm:text-sm">
            You have <span className="font-bold">{wishlistItems.length}</span>{" "}
            saved {wishlistItems.length === 1 ? "product" : "products"}.
          </p>
        </div>

        {/* Empty Wishlist */}
        {wishlistItems.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-12 text-center shadow-sm sm:rounded-3xl sm:px-5 sm:py-16">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 sm:h-20 sm:w-20">
              <Heart size={34} className="text-red-400" />
            </div>

            <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
              Your wishlist is empty!
            </h2>

            <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-slate-500 sm:text-sm">
              You haven&apos;t saved any medicines yet. Explore our products and
              add your favourite items to your wishlist.
            </p>

            <Link
              href="/medicines"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 sm:mt-7 sm:px-6 sm:text-sm"
            >
              <ShoppingBag size={17} />
              Explore Medicines
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          /* Products Grid: 2 cards on mobile */
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {wishlistItems.map((product) => (
              <div
                key={product.id}
                className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:rounded-2xl"
              >
                {/* Product Image */}
                <div className="relative flex h-32 items-center justify-center bg-slate-50 p-2 sm:h-52 sm:p-5">
                  {product.images?.[0] ? (
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-3 sm:p-5"
                    />
                  ) : (
                    <Package
                      size={40}
                      className="text-slate-300 sm:h-14 sm:w-14"
                    />
                  )}

                  <span className="absolute left-2 top-2 rounded-full bg-green-100 px-2 py-0.5 text-[9px] font-semibold text-green-700 sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">
                    Saved
                  </span>

                  <button
                    type="button"
                    onClick={() => handleRemove(product.id, product.name)}
                    aria-label="Remove from wishlist"
                    title="Remove from wishlist"
                    className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white text-red-500 shadow-md transition hover:bg-red-50 sm:right-3 sm:top-3 sm:h-10 sm:w-10"
                  >
                    <Heart
                      size={14}
                      fill="currentColor"
                      className="sm:h-5 sm:w-5"
                    />
                  </button>
                </div>

                {/* Product Details */}
                <div className="flex flex-1 flex-col p-2.5 sm:p-5">
                  <p className="mb-1 truncate text-[9px] font-medium uppercase tracking-wide text-blue-600 sm:text-xs">
                    {product.brand}
                  </p>

                  <Link href={`/product/${product.slug}`}>
                    <h3 className="line-clamp-2 min-h-9 text-xs font-semibold leading-snug text-slate-900 transition hover:text-blue-600 sm:min-h-12 sm:text-base">
                      {product.name}
                    </h3>
                  </Link>

                  {/* Price */}
                  <div className="mt-2 flex flex-wrap items-baseline gap-1 sm:mt-3 sm:gap-2">
                    <span className="text-sm font-bold text-slate-900 sm:text-xl">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    {product.originalPrice > product.price && (
                      <>
                        <span className="text-[9px] text-slate-400 line-through sm:text-sm">
                          ₹{product.originalPrice.toLocaleString("en-IN")}
                        </span>

                        <span className="text-[9px] font-semibold text-green-600 sm:text-xs">
                          {Math.round(
                            ((product.originalPrice - product.price) /
                              product.originalPrice) *
                              100,
                          )}
                          % OFF
                        </span>
                      </>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="mt-auto flex gap-1.5 pt-3 sm:gap-2 sm:pt-5">
                    <Link
                      href={`/product/${product.slug}`}
                      className="flex min-w-0 flex-1 items-center justify-center gap-1 rounded-lg bg-blue-600 px-1.5 py-2.5 text-[10px] font-semibold text-white transition hover:bg-blue-700 sm:gap-2 sm:rounded-xl sm:px-3 sm:py-3 sm:text-sm"
                    >
                      View Product
                      <ArrowRight
                        size={13}
                        className="shrink-0 sm:h-4 sm:w-4"
                      />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleRemove(product.id, product.name)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500 sm:h-11 sm:w-11 sm:rounded-xl"
                      title="Remove product"
                      aria-label="Remove product"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
