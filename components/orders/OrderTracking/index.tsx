"use client";

import {
  CheckCircle2,
  Circle,
  Package,
  Truck,
  Home,
  XCircle,
} from "lucide-react";

import type { OrderStatusType } from "../OrderStatus";

interface OrderTrackingProps {
  status: OrderStatusType;
  orderDate?: string;
  estimatedDelivery?: string;
}

const steps = [
  {
    status: "PROCESSING",
    title: "Order Processing",
    description: "Your order is being prepared.",
    icon: Package,
  },
  {
    status: "SHIPPED",
    title: "Order Shipped",
    description: "Your order has been dispatched.",
    icon: Truck,
  },
  {
    status: "OUT_FOR_DELIVERY",
    title: "Out for Delivery",
    description: "Your order is on its way to your address.",
    icon: Truck,
  },
  {
    status: "DELIVERED",
    title: "Delivered",
    description: "Your order has been delivered successfully.",
    icon: Home,
  },
];

export default function OrderTracking({
  status,
  orderDate,
  estimatedDelivery,
}: OrderTrackingProps) {
  if (status === "CANCELLED") {
    return (
      <section className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm">
        <div className="rounded-xl bg-red-50 p-4">
          <div className="flex items-center gap-3 text-red-700">
            <XCircle size={25} />

            <h2 className="font-extrabold">Order Cancelled</h2>
          </div>

          <p className="mt-2 text-sm leading-6 text-red-600">
            This order has been cancelled and will not be delivered.
          </p>
        </div>

        {orderDate && (
          <p className="mt-4 text-xs text-gray-500">
            Original order date: {orderDate}
          </p>
        )}
      </section>
    );
  }

  const currentIndex = steps.findIndex((step) => step.status === status);

  // Unknown or unsupported statuses should not appear as completed.
  const progressIndex = currentIndex === -1 ? 0 : currentIndex;

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      {/* Header */}
      <div className="mb-7">
        <div className="flex items-center gap-2">
          <Truck size={21} className="text-emerald-600" />

          <h2 className="text-lg font-extrabold text-gray-900">
            Track Your Order
          </h2>
        </div>

        {estimatedDelivery && status !== "DELIVERED" && (
          <div className="mt-4 rounded-xl bg-emerald-50 p-3">
            <p className="text-xs text-gray-500">Expected Delivery</p>

            <p className="mt-1 text-sm font-bold text-emerald-700">
              {estimatedDelivery}
            </p>
          </div>
        )}

        {status === "DELIVERED" && (
          <div className="mt-4 rounded-xl bg-emerald-50 p-3">
            <p className="flex items-center gap-2 text-sm font-bold text-emerald-700">
              <CheckCircle2 size={18} />
              Your order has been delivered!
            </p>
          </div>
        )}
      </div>

      {/* Timeline */}
      <div>
        {steps.map((step, index) => {
          const completed = index <= progressIndex;
          const active = index === progressIndex;
          const Icon = step.icon;

          return (
            <div
              key={step.status}
              className="relative flex gap-4 pb-8 last:pb-0"
            >
              {/* Connecting Line */}
              {index !== steps.length - 1 && (
                <div
                  className={`absolute left-[15px] top-8 h-[calc(100%-8px)] w-0.5 ${
                    index < progressIndex ? "bg-emerald-500" : "bg-gray-200"
                  }`}
                />
              )}

              {/* Icon */}
              <div
                className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  completed
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {completed ? <Icon size={17} /> : <Circle size={15} />}
              </div>

              {/* Details */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3
                    className={`text-sm font-bold ${
                      active
                        ? "text-emerald-700"
                        : completed
                          ? "text-gray-900"
                          : "text-gray-400"
                    }`}
                  >
                    {step.title}
                  </h3>

                  {active && (
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                      CURRENT
                    </span>
                  )}
                </div>

                <p className="mt-1 text-xs leading-5 text-gray-500">
                  {step.description}
                </p>

                {index === 0 && orderDate && (
                  <p className="mt-1 text-xs text-gray-400">{orderDate}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
