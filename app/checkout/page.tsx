"use client";

import Link from "next/link";
import { ArrowRight, ShoppingBag, ShieldCheck, ArrowLeft } from "lucide-react";

import { useCart } from "@/context/CartContext";

import OrderSummary, {
  type CheckoutProduct,
} from "@/components/checkout/OrderSummary";

export default function CheckoutPage() {
  const { cartItems } = useCart();

  // Convert CartContext products into CheckoutProduct format
  const products: CheckoutProduct[] = cartItems.map((item) => ({
    id: item.id,
    name: item.name,
    image: item.images?.[0] || "",
    price: item.price,
    quantity: item.quantity,
  }));

  if (products.length === 0) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
            <ShoppingBag size={38} className="text-green-700" />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-gray-900">
            Your Cart is Empty
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Please add medicines and healthcare products before proceeding with
            checkout.
          </p>

          <Link
            href="/products"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-3 font-bold text-white transition hover:bg-green-800"
          >
            Browse Products
            <ArrowRight size={18} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/cart"
            className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-green-700"
          >
            <ArrowLeft size={17} />
            Back to Cart
          </Link>

          <p className="text-sm font-bold uppercase tracking-widest text-green-700">
            MediHeal Pharmacy
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-gray-900">
            Checkout
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Review your order before continuing.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_380px]">
          {/* Order Details */}
          <section className="rounded-2xl border border-gray-100 bg-white p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-700">
                <ShoppingBag size={23} />
              </div>

              <div>
                <h2 className="font-bold text-gray-900">Order Details</h2>

                <p className="text-sm text-gray-500">
                  {products.length} product type(s)
                </p>
              </div>
            </div>

            {/* Products */}
            <div className="mt-6 space-y-4">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="flex justify-between gap-3 border-b border-gray-100 pb-4"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">
                      {product.name}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Quantity: {product.quantity}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Price: ₹{product.price.toLocaleString("en-IN")}
                    </p>
                  </div>

                  <p className="text-sm font-bold text-gray-900">
                    ₹
                    {(product.price * product.quantity).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>

            {/* Security */}
            <div className="mt-6 flex items-center gap-2 text-sm text-green-700">
              <ShieldCheck size={19} />
              Safe and secure checkout
            </div>

            <Link
              href="/products"
              className="mt-5 inline-block text-sm font-semibold text-green-700 hover:underline"
            >
              Continue Shopping
            </Link>
          </section>

          {/* Order Summary */}
          <div>
            <OrderSummary products={products} />

            <Link
              href="/checkout/address"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-4 text-sm font-bold text-white transition hover:bg-green-800"
            >
              Continue to Address
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
