"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Truck,
} from "lucide-react";

import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const router = useRouter();

  const {
    cartItems,
    cartCount,
    cartTotal,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();

  const formatPrice = (price?: number | null) => {
    const safePrice = Number(price ?? 0);

    if (!Number.isFinite(safePrice)) {
      return "₹0";
    }

    return `₹${safePrice.toLocaleString("en-IN")}`;
  };

  // Empty Cart
  if (cartItems.length === 0) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center bg-slate-50 px-3 py-10 sm:px-5 sm:py-16">
        <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-5 text-center shadow-sm sm:rounded-3xl sm:p-8">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 sm:h-24 sm:w-24">
            <ShoppingCart size={36} className="text-blue-600 sm:h-11 sm:w-11" />
          </div>

          <h1 className="mt-5 text-xl font-bold text-gray-900 sm:mt-6 sm:text-2xl">
            Your Cart is Empty
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Add medicines and healthcare products to your cart. Your selected
            products will appear here.
          </p>

          <Link
            href="/medicines"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 sm:mt-7 sm:w-auto sm:px-6"
          >
            Continue Shopping
            <ArrowRight size={18} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 px-3 py-5 sm:px-5 sm:py-8 lg:px-6 lg:py-12">
      <div className="mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="mb-5 sm:mb-8">
          <Link
            href="/medicines"
            className="mb-4 inline-flex items-center gap-2 text-xs font-medium text-gray-500 transition hover:text-blue-600 sm:mb-5 sm:text-sm"
          >
            <ArrowLeft size={16} />
            Continue Shopping
          </Link>

          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h1 className="text-xl font-bold text-gray-900 sm:text-2xl lg:text-3xl">
                Shopping Cart
              </h1>

              <p className="mt-1 text-xs text-gray-500 sm:mt-2 sm:text-sm">
                Review your selected healthcare products.
              </p>
            </div>

            <span className="shrink-0 rounded-full bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 sm:px-4 sm:text-sm">
              {cartCount} {cartCount === 1 ? "Item" : "Items"}
            </span>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3 lg:gap-8">
          {/* Cart Products */}
          <section className="min-w-0 space-y-3 lg:col-span-2 lg:space-y-4">
            {/* Cart Header */}
            <div className="flex items-center justify-between gap-2 rounded-xl border border-gray-100 bg-white px-3 py-3 sm:rounded-2xl sm:px-5 sm:py-4">
              <h2 className="text-sm font-bold text-gray-900 sm:text-base">
                Cart Items ({cartItems.length})
              </h2>

              <button
                type="button"
                onClick={clearCart}
                className="shrink-0 text-xs font-semibold text-red-500 transition hover:text-red-700 sm:text-sm"
              >
                Clear Cart
              </button>
            </div>

            {/* Product List */}
            {cartItems.map((item, index) => {
              const uniqueKey = `${String(item.id ?? item.slug ?? "item")}-${index}`;

              const productHref = item.slug
                ? `/product/${item.slug}`
                : "/medicines";

              return (
                <article
                  key={uniqueKey}
                  className="rounded-xl border border-gray-100 bg-white p-3 shadow-sm sm:rounded-2xl sm:p-5"
                >
                  <div className="flex min-w-0 gap-3 sm:gap-5">
                    {/* Product Image */}
                    <Link
                      href={productHref}
                      className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-50 sm:h-32 sm:w-32"
                    >
                      {item.images?.[0] ? (
                        <Image
                          src={item.images[0]}
                          alt={item.name || "Product image"}
                          fill
                          sizes="(max-width: 640px) 96px, 128px"
                          className="object-contain p-2 sm:p-3"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <ShoppingCart size={30} className="text-gray-300" />
                        </div>
                      )}
                    </Link>

                    {/* Product Details */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-[10px] font-medium uppercase tracking-wide text-gray-400 sm:text-xs">
                          {item.brand}
                        </p>

                        <Link
                          href={productHref}
                          className="mt-1 line-clamp-2 block text-sm font-bold leading-5 text-gray-900 transition hover:text-blue-600 sm:text-base sm:leading-6"
                        >
                          {item.name}
                        </Link>

                        <p className="mt-1 line-clamp-1 text-[11px] text-gray-500 sm:text-sm">
                          {item.category}
                        </p>

                        <p className="mt-1.5 text-sm font-bold text-blue-700 sm:mt-2 sm:text-lg">
                          {formatPrice(item.price)}
                        </p>
                      </div>

                      {/* Quantity & Total */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        {/* Quantity Controls */}
                        <div className="flex h-8 items-center overflow-hidden rounded-lg border border-gray-200 sm:h-9 sm:rounded-xl">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="flex h-full w-8 items-center justify-center text-gray-600 transition hover:bg-gray-100 sm:w-10"
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            <Minus size={14} />
                          </button>

                          <span className="min-w-8 text-center text-xs font-semibold text-gray-900 sm:min-w-10 sm:text-sm">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="flex h-full w-8 items-center justify-center text-gray-600 transition hover:bg-gray-100 sm:w-10"
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        {/* Total & Remove */}
                        <div className="flex items-center gap-2 sm:gap-4">
                          <p className="text-xs font-bold text-gray-900 sm:text-base">
                            {formatPrice(
                              Number(item.price) * Number(item.quantity),
                            )}
                          </p>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-red-500 transition hover:bg-red-50 sm:h-9 sm:w-9"
                            aria-label={`Remove ${item.name} from cart`}
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          {/* Order Summary */}
          <aside className="min-w-0 rounded-xl border border-gray-100 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-6 lg:sticky lg:top-24">
            <h2 className="text-base font-bold text-gray-900 sm:text-lg">
              Order Summary
            </h2>

            <div className="mt-5 space-y-4 sm:mt-6">
              <div className="flex justify-between gap-3 text-xs text-gray-500 sm:text-sm">
                <span>Subtotal ({cartCount} items)</span>

                <span className="shrink-0 font-semibold text-gray-900">
                  {formatPrice(cartTotal)}
                </span>
              </div>

              <div className="flex flex-wrap justify-between gap-2 text-xs text-gray-500 sm:text-sm">
                <span>Delivery Charges</span>

                <span className="text-right font-medium text-gray-700">
                  Calculated at checkout
                </span>
              </div>

              <div className="border-t border-dashed border-gray-200 pt-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-bold text-gray-900 sm:text-base">
                    Subtotal
                  </span>

                  <span className="text-lg font-bold text-gray-900 sm:text-xl">
                    {formatPrice(cartTotal)}
                  </span>
                </div>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              type="button"
              onClick={() => router.push("/checkout/address")}
              className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700 sm:mt-7 sm:py-4 sm:text-base"
            >
              Proceed to Checkout
              <ArrowRight size={18} />
            </button>

            {/* Trust Information */}
            <div className="mt-5 space-y-4 border-t border-gray-100 pt-5 sm:mt-6">
              <div className="flex items-start gap-3">
                <Truck size={19} className="mt-0.5 shrink-0 text-green-600" />

                <p className="text-xs leading-5 text-gray-500">
                  Delivery details will be confirmed during checkout.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={19}
                  className="mt-0.5 shrink-0 text-green-600"
                />

                <p className="text-xs leading-5 text-gray-500">
                  Secure checkout for your healthcare purchases.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
