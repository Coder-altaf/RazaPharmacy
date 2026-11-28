"use client";

import { useState } from "react";
import { Tag, Truck, ShieldCheck, PackageCheck } from "lucide-react";

export interface CheckoutProduct {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  prescriptionRequired?: boolean;
  image?: string;
}

interface OrderSummaryProps {
  products: CheckoutProduct[];
  freeDeliveryThreshold?: number;
  deliveryCharge?: number;
  onApplyCoupon?: (code: string) => number;
}

export default function OrderSummary({
  products,
  freeDeliveryThreshold = 499,
  deliveryCharge = 40,
  onApplyCoupon,
}: OrderSummaryProps) {
  const [couponInput, setCouponInput] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");

  const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;

  // Product total
  const itemTotal = products.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // Original MRP total
  const mrpTotal = products.reduce(
    (total, item) => total + (item.originalPrice || item.price) * item.quantity,
    0,
  );

  // Product discount
  const productSavings = Math.max(0, mrpTotal - itemTotal);

  // Delivery charges
  const isFreeDelivery = itemTotal >= freeDeliveryThreshold;

  const shippingFee = itemTotal === 0 || isFreeDelivery ? 0 : deliveryCharge;

  // Final amount
  const grandTotal = Math.max(0, itemTotal + shippingFee - couponDiscount);

  // Prescription check
  const hasPrescriptionItems = products.some(
    (item) => item.prescriptionRequired,
  );

  // Apply coupon
  const handleCoupon = () => {
    const code = couponInput.trim().toUpperCase();

    if (!code) {
      setCouponMsg("Please enter a coupon code.");
      setCouponDiscount(0);
      return;
    }

    let discount = 0;

    if (onApplyCoupon) {
      discount = onApplyCoupon(code);
    } else if (code === "MEDI10") {
      discount = Math.round(itemTotal * 0.1);
    }

    discount = Math.min(Math.max(0, discount), itemTotal);

    setCouponDiscount(discount);

    if (discount > 0) {
      setCouponMsg(
        `Coupon applied successfully! You saved ${formatPrice(discount)}.`,
      );
    } else {
      setCouponMsg("Invalid coupon code.");
    }
  };

  return (
    <div className="w-full min-w-0 space-y-5 overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:space-y-6 sm:p-6 lg:p-7">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50">
            <PackageCheck size={21} className="text-green-700" />
          </div>

          <div className="min-w-0">
            <h2 className="text-base font-extrabold text-gray-900 sm:text-lg">
              Order Summary
            </h2>

            <p className="mt-0.5 text-xs text-gray-500">
              Review your order details
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-700">
          {products.length} {products.length === 1 ? "Item" : "Items"}
        </span>
      </div>

      {/* Prescription Warning */}
      {hasPrescriptionItems && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3 sm:p-4">
          <ShieldCheck size={20} className="mt-0.5 shrink-0 text-amber-700" />

          <p className="text-xs leading-5 text-amber-800 sm:text-sm">
            One or more products require a valid doctor's prescription before
            dispatch.
          </p>
        </div>
      )}

      {/* Products */}
      <div>
        <h3 className="mb-3 text-sm font-bold text-gray-800">
          Products ({products.length})
        </h3>

        <div className="max-h-72 divide-y divide-gray-100 overflow-y-auto overscroll-contain pr-1">
          {products.map((item) => (
            <div
              key={item.id}
              className="flex min-w-0 items-center justify-between gap-3 py-3 sm:gap-4"
            >
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 break-words text-sm font-semibold leading-5 text-gray-800">
                  {item.name}
                </p>

                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-gray-500">
                    Qty: {item.quantity}
                  </span>

                  <span className="text-gray-300">•</span>

                  <span className="text-xs text-gray-500">
                    {formatPrice(item.price)} each
                  </span>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <p className="text-sm font-bold text-gray-900">
                  {formatPrice(item.price * item.quantity)}
                </p>

                {item.originalPrice && item.originalPrice > item.price && (
                  <p className="mt-1 text-xs text-gray-400 line-through">
                    {formatPrice(item.originalPrice * item.quantity)}
                  </p>
                )}
              </div>
            </div>
          ))}

          {products.length === 0 && (
            <div className="py-8 text-center">
              <PackageCheck size={30} className="mx-auto text-gray-300" />

              <p className="mt-2 text-sm text-gray-500">Your cart is empty.</p>
            </div>
          )}
        </div>
      </div>

      {/* Coupon */}
      <div className="rounded-xl border border-dashed border-green-300 bg-green-50/60 p-3.5 sm:p-4">
        <div className="mb-3 flex items-center gap-2">
          <Tag size={18} className="shrink-0 text-green-700" />

          <div>
            <h3 className="text-sm font-bold text-gray-900">Apply Coupon</h3>

            <p className="mt-0.5 text-xs text-gray-500">
              Get extra savings on your order
            </p>
          </div>
        </div>

        <div className="flex w-full min-w-0 flex-col gap-2 min-[380px]:flex-row">
          <input
            type="text"
            value={couponInput}
            onChange={(e) => {
              setCouponInput(e.target.value);
              setCouponMsg("");
              setCouponDiscount(0);
            }}
            placeholder="Enter coupon code"
            aria-label="Coupon code"
            className="h-11 min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-3 text-sm font-medium uppercase text-gray-800 outline-none transition placeholder:normal-case placeholder:text-gray-400 focus:border-green-600 focus:ring-2 focus:ring-green-100"
          />

          <button
            type="button"
            onClick={handleCoupon}
            disabled={itemTotal <= 0}
            className="h-11 w-full shrink-0 rounded-lg bg-green-700 px-5 text-sm font-bold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50 min-[380px]:w-auto"
          >
            Apply
          </button>
        </div>

        {couponMsg && (
          <p
            className={`mt-2 text-xs leading-5 ${
              couponDiscount > 0 ? "font-medium text-green-700" : "text-red-600"
            }`}
          >
            {couponMsg}
          </p>
        )}

        {!onApplyCoupon && (
          <p className="mt-2 text-xs text-gray-500">
            Try coupon code:{" "}
            <span className="font-bold text-green-700">MEDI10</span>
          </p>
        )}
      </div>

      {/* Price Details */}
      <div className="space-y-3 border-t border-gray-100 pt-4">
        <h3 className="mb-4 text-sm font-bold text-gray-900">Price Details</h3>

        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-gray-500">Total MRP</span>

          <span className="font-semibold text-gray-800">
            {formatPrice(mrpTotal)}
          </span>
        </div>

        {productSavings > 0 && (
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="text-green-700">Product Discount</span>

            <span className="font-semibold text-green-700">
              -{formatPrice(productSavings)}
            </span>
          </div>
        )}

        {couponDiscount > 0 && (
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="text-green-700">Coupon Discount</span>

            <span className="font-semibold text-green-700">
              -{formatPrice(couponDiscount)}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="flex items-center gap-2 text-gray-500">
            <Truck size={16} className="shrink-0" />
            Delivery Fee
          </span>

          {isFreeDelivery ? (
            <span className="font-semibold text-green-700">FREE</span>
          ) : (
            <span className="font-semibold text-gray-800">
              {formatPrice(shippingFee)}
            </span>
          )}
        </div>
      </div>

      {/* Free Delivery Message */}
      {!isFreeDelivery && itemTotal > 0 && (
        <div className="rounded-xl border border-blue-100 bg-blue-50 px-3 py-3">
          <p className="text-xs leading-5 text-blue-800 sm:text-sm">
            Add{" "}
            <strong>{formatPrice(freeDeliveryThreshold - itemTotal)}</strong>{" "}
            more to get FREE delivery!
          </p>

          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-blue-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{
                width: `${Math.min(
                  100,
                  (itemTotal / freeDeliveryThreshold) * 100,
                )}%`,
              }}
            />
          </div>
        </div>
      )}

      {isFreeDelivery && itemTotal > 0 && (
        <div className="flex items-center gap-2 rounded-xl bg-green-50 px-3 py-3">
          <Truck size={17} className="shrink-0 text-green-700" />

          <p className="text-xs font-semibold text-green-700">
            Congratulations! You got FREE delivery.
          </p>
        </div>
      )}

      {/* Grand Total */}
      <div className="rounded-xl border border-green-100 bg-green-50/70 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-base font-extrabold text-gray-900 sm:text-lg">
              Total Amount
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Inclusive of applicable charges
            </p>
          </div>

          <p className="shrink-0 text-2xl font-extrabold tracking-tight text-green-800 sm:text-3xl">
            {formatPrice(grandTotal)}
          </p>
        </div>

        {productSavings + couponDiscount > 0 && (
          <div className="mt-3 border-t border-green-100 pt-3">
            <p className="text-xs font-semibold text-green-700">
              You saved {formatPrice(productSavings + couponDiscount)} on this
              order!
            </p>
          </div>
        )}
      </div>

      {/* Secure Checkout */}
      <div className="flex items-center justify-center gap-2 pt-1 text-center">
        <ShieldCheck size={16} className="shrink-0 text-green-600" />

        <p className="text-xs font-medium text-gray-500">
          Safe and secure checkout with MediHeal Pharmacy
        </p>
      </div>
    </div>
  );
}
