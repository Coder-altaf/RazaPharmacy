"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  CheckCircle2,
  Package,
  ShoppingBag,
  Receipt,
  Truck,
  MapPin,
  Phone,
  CalendarDays,
  ShieldCheck,
  ArrowRight,
  Clock3,
} from "lucide-react";

import { getOrderById, type StoredOrder } from "@/lib/orders";

export default function CheckoutSuccessPage() {
  const [order, setOrder] = useState<StoredOrder | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const orderId = sessionStorage.getItem("mediheal-latest-order");

      if (orderId) {
        const savedOrder = getOrderById(orderId);

        if (savedOrder) {
          setOrder(savedOrder);
        }
      }
    } catch (error) {
      console.error("Unable to load placed order:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const formatPrice = (price: number) =>
    `₹${Number(price || 0).toLocaleString("en-IN")}`;

  if (!isLoaded) {
    return (
      <main className="flex min-h-[80vh] items-center justify-center bg-[#f6f9f7] px-4">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
          <p className="text-sm font-medium text-gray-500">
            Loading your order...
          </p>
        </div>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="flex min-h-[80vh] items-center justify-center bg-[#f6f9f7] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
            <Package size={38} className="text-gray-400" />
          </div>

          <h1 className="mt-5 text-2xl font-extrabold text-gray-900">
            Order Not Found
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            We could not find your latest order. Please check your orders
            section.
          </p>

          <Link
            href="/account/orders"
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-green-800"
          >
            View My Orders
            <ArrowRight size={17} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f8f6] px-3 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-6xl">
        {/* Success Header */}
        <section className="relative overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-green-50 blur-3xl" />

          <div className="relative px-5 py-10 text-center sm:px-10 sm:py-14 lg:py-16">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 ring-8 ring-green-50 sm:h-24 sm:w-24">
              <CheckCircle2
                size={52}
                strokeWidth={1.8}
                className="text-green-600 sm:h-14 sm:w-14"
              />
            </div>

            <div className="mt-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-green-700">
                <ShieldCheck size={14} />
                Order Confirmed
              </span>

              <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
                Order Placed Successfully!
              </h1>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                Thank you for shopping with MediHeal Pharmacy. Your order has
                been received and is being prepared.
              </p>
            </div>

            {/* Order ID */}
            <div className="mx-auto mt-7 max-w-md rounded-2xl border border-green-100 bg-green-50/80 p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-700">
                Your Order ID
              </p>

              <p className="mt-2 break-all text-2xl font-extrabold tracking-wide text-green-800 sm:text-3xl">
                #{order.id}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-green-700">
                  <Clock3 size={14} />
                  Processing
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-gray-700">
                  <CalendarDays size={14} />
                  {order.orderDate}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Order Summary */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-gray-900 sm:text-xl">
                    Order Summary
                  </h2>

                  <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                    Items included in your order
                  </p>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50">
                  <Receipt size={22} className="text-green-700" />
                </div>
              </div>

              <div className="space-y-5">
                {order.items.map((product, index) => (
                  <div
                    key={`${product.id}-${index}`}
                    className="flex items-center gap-3 border-b border-gray-100 pb-5 last:border-0 last:pb-0 sm:gap-5"
                  >
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-gray-50 sm:h-20 sm:w-20">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-contain p-2"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 text-sm font-bold leading-5 text-gray-900 sm:text-base">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-xs text-gray-500 sm:text-sm">
                        Quantity: {product.quantity}
                      </p>

                      <p className="mt-1 text-xs font-medium text-gray-500">
                        {formatPrice(product.price)} / item
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-sm font-extrabold text-gray-900 sm:text-base">
                        {formatPrice(product.price * product.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Delivery Address */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                  <MapPin size={22} className="text-blue-600" />
                </div>

                <div>
                  <h2 className="font-extrabold text-gray-900">
                    Delivery Address
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    Your order will be delivered here
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-gray-100 bg-gray-50 p-4">
                <p className="font-bold text-gray-900">{order.customerName}</p>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {order.address}
                </p>

                <div className="mt-3 flex items-center gap-2 text-sm font-medium text-gray-600">
                  <Phone size={15} className="text-green-700" />
                  {order.phone}
                </div>
              </div>
            </section>
          </div>

          {/* Right Column */}
          <aside className="space-y-6">
            {/* Delivery Status */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50">
                  <Truck size={23} className="text-green-700" />
                </div>

                <div>
                  <h2 className="font-extrabold text-gray-900">
                    Delivery Details
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    Estimated delivery
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-green-50 p-4">
                <p className="text-xs font-semibold text-green-700">
                  EXPECTED DELIVERY
                </p>

                <p className="mt-2 text-lg font-extrabold text-green-800">
                  {order.estimatedDelivery || "To be confirmed"}
                </p>
              </div>

              <div className="mt-5 flex items-start gap-3">
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-green-600"
                />

                <div>
                  <p className="text-sm font-bold text-gray-800">
                    Order Received
                  </p>

                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Your order has been successfully placed.
                  </p>
                </div>
              </div>
            </section>

            {/* Payment Summary */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-extrabold text-gray-900">
                Payment Details
              </h2>

              <div className="mt-5 space-y-4">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-500">Subtotal</span>

                  <span className="font-semibold text-gray-900">
                    {formatPrice(order.subtotal)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-gray-500">Delivery Charge</span>

                  <span className="font-semibold text-green-700">
                    {order.deliveryCharge === 0
                      ? "Free"
                      : formatPrice(order.deliveryCharge)}
                  </span>
                </div>

                {order.discount > 0 && (
                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-gray-500">Discount</span>

                    <span className="font-semibold text-green-700">
                      -{formatPrice(order.discount)}
                    </span>
                  </div>
                )}

                <div className="border-t border-dashed border-gray-200 pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-bold text-gray-900">
                      Total Amount
                    </span>

                    <span className="text-xl font-extrabold text-gray-900">
                      {formatPrice(order.total)}
                    </span>
                  </div>
                </div>
              </div>

              {/* COD Payment */}
              <div className="mt-5 rounded-xl border border-amber-100 bg-amber-50 p-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={19} className="text-amber-700" />

                  <p className="text-sm font-bold text-amber-900">
                    {order.paymentMethod}
                  </p>
                </div>

                <p className="mt-2 text-xs leading-5 text-amber-800">
                  Payment is pending. Please pay when your order is delivered.
                </p>

                <span className="mt-3 inline-flex rounded-full bg-white px-3 py-1 text-xs font-bold text-amber-800">
                  {order.paymentStatus}
                </span>
              </div>
            </section>

            {/* Action Buttons */}
            <section className="space-y-3">
              <Link
                href="/account/orders"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-green-800"
              >
                <Package size={18} />
                View My Orders
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/products"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-4 text-sm font-bold text-gray-700 transition hover:border-green-300 hover:bg-green-50"
              >
                <ShoppingBag size={18} />
                Continue Shopping
              </Link>
            </section>
          </aside>
        </div>

        {/* Footer Message */}
        <div className="mt-8 rounded-2xl border border-green-100 bg-white px-5 py-6 text-center shadow-sm">
          <div className="flex items-center justify-center gap-2 text-green-700">
            <ShieldCheck size={19} />

            <p className="text-sm font-bold">
              Thank you for trusting MediHeal Pharmacy
            </p>
          </div>

          <p className="mt-2 text-xs text-gray-500">
            Your Health, Our Priority.
          </p>
        </div>
      </div>
    </main>
  );
}
