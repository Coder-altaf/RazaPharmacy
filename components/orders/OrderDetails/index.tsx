"use client";

import Image from "next/image";
import {
  MapPin,
  Package,
  ReceiptText,
  CreditCard,
  ShieldCheck,
} from "lucide-react";

import OrderStatus, { type OrderStatusType } from "../OrderStatus";

export interface OrderItem {
  id: string;
  name: string;
  image: string;
  quantity: number;
  price: number;
}

export interface OrderDetailsData {
  id: string;
  orderDate: string;
  status: OrderStatusType;
  items: OrderItem[];
  subtotal: number;
  deliveryCharge: number;
  discount: number;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  customerName: string;
  phone: string;
  address: string;
  estimatedDelivery?: string;
}

interface OrderDetailsProps {
  order: OrderDetailsData;
}

const formatPrice = (price: number) =>
  `₹${Number(price || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function OrderDetails({ order }: OrderDetailsProps) {
  const paymentCompleted =
    order.paymentStatus?.toLowerCase() === "paid" ||
    order.paymentStatus?.toLowerCase() === "completed";

  return (
    <div className="space-y-5">
      {/* Order Information */}
      <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Order ID
            </p>

            <h2 className="mt-1 break-all text-xl font-extrabold text-gray-900">
              #{order.id}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Placed on {order.orderDate}
            </p>
          </div>

          <OrderStatus status={order.status} />
        </div>
      </section>

      {/* Ordered Products */}
      <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-2">
          <Package className="text-emerald-600" size={21} />

          <h2 className="text-lg font-bold text-gray-900">Ordered Items</h2>
        </div>

        {order.items.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 py-4 first:pt-0 last:pb-0"
              >
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-50">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-contain p-2"
                    />
                  ) : (
                    <Package size={28} className="text-gray-300" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="break-words text-sm font-bold text-gray-900">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Quantity: {item.quantity}
                  </p>

                  <p className="mt-2 text-sm font-extrabold text-gray-900">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-xl bg-gray-50 p-4 text-sm text-gray-500">
            No product information available.
          </p>
        )}
      </section>

      {/* Delivery Address */}
      <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <MapPin className="text-emerald-600" size={21} />

          <h2 className="text-lg font-bold text-gray-900">Delivery Address</h2>
        </div>

        <div className="rounded-xl bg-gray-50 p-4">
          <h3 className="text-sm font-bold text-gray-900">
            {order.customerName || "Customer"}
          </h3>

          <p className="mt-1 text-sm text-gray-600">
            {order.phone || "Phone number not available"}
          </p>

          <p className="mt-2 whitespace-pre-line text-sm leading-6 text-gray-600">
            {order.address || "Delivery address not available"}
          </p>
        </div>
      </section>

      {/* Payment Summary */}
      <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-2">
          <ReceiptText className="text-emerald-600" size={21} />

          <h2 className="text-lg font-bold text-gray-900">Payment Summary</h2>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between gap-3 text-gray-600">
            <span>Subtotal</span>
            <span className="font-medium text-gray-900">
              {formatPrice(order.subtotal)}
            </span>
          </div>

          <div className="flex justify-between gap-3 text-gray-600">
            <span>Delivery Charge</span>

            <span className="font-medium text-gray-900">
              {order.deliveryCharge === 0
                ? "Free"
                : formatPrice(order.deliveryCharge)}
            </span>
          </div>

          <div className="flex justify-between gap-3 text-emerald-700">
            <span>Discount</span>

            <span className="font-semibold">
              -{formatPrice(order.discount)}
            </span>
          </div>

          <div className="border-t border-dashed border-gray-200 pt-4">
            <div className="flex justify-between gap-3 text-base font-extrabold text-gray-900">
              <span>Total Amount</span>

              <span>{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>

        {/* Payment Information */}
        <div className="mt-5 space-y-4 rounded-xl bg-gray-50 p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-white p-2 text-emerald-700">
              <CreditCard size={19} />
            </div>

            <div>
              <p className="text-xs text-gray-500">Payment Method</p>

              <p className="mt-1 text-sm font-bold text-gray-900">
                {order.paymentMethod || "Not available"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-white p-2 text-emerald-700">
              <ShieldCheck size={19} />
            </div>

            <div>
              <p className="text-xs text-gray-500">Payment Status</p>

              <p
                className={`mt-1 text-sm font-bold ${
                  paymentCompleted ? "text-emerald-700" : "text-amber-700"
                }`}
              >
                {order.paymentStatus || "Pending"}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
