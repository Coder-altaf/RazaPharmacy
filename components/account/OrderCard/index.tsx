"use client";

import Link from "next/link";
import {
  Package,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Truck,
  Clock,
  XCircle,
} from "lucide-react";

export interface CustomerOrder {
  id: string;
  date: string;
  items: string[];
  total: number;
  status: "Processing" | "Shipped" | "Delivered" | "Cancelled";
}

interface OrderCardProps {
  order: CustomerOrder;
}

const statusConfig = {
  Processing: {
    style: "bg-yellow-50 text-yellow-700 border-yellow-200",
    icon: Clock,
  },
  Shipped: {
    style: "bg-blue-50 text-blue-700 border-blue-200",
    icon: Truck,
  },
  Delivered: {
    style: "bg-green-50 text-green-700 border-green-200",
    icon: CheckCircle2,
  },
  Cancelled: {
    style: "bg-red-50 text-red-700 border-red-200",
    icon: XCircle,
  },
};

export default function OrderCard({ order }: OrderCardProps) {
  const StatusIcon = statusConfig[order.status].icon;

  return (
    <article className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:border-green-100 hover:shadow-md">
      <div className="p-4 sm:p-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
              <Package size={23} />
            </div>

            <div className="min-w-0">
              <h3 className="truncate font-extrabold text-gray-900">
                Order #{order.id}
              </h3>

              <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                <CalendarDays size={14} />
                {order.date}
              </p>
            </div>
          </div>

          {/* Status */}
          <span
            className={`flex w-fit items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${statusConfig[order.status].style}`}
          >
            <StatusIcon size={14} />
            {order.status}
          </span>
        </div>

        <div className="my-5 border-t border-gray-100" />

        {/* Items */}
        <div>
          <p className="text-xs font-bold tracking-wider text-gray-400">
            ORDER ITEMS
          </p>

          <ul className="mt-3 space-y-2">
            {order.items.map((item, index) => (
              <li
                key={`${order.id}-${index}`}
                className="flex items-start gap-2 text-sm text-gray-700"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-green-600" />
                <span className="break-words">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="my-5 border-t border-gray-100" />

        {/* Footer */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium text-gray-500">Total Amount</p>

            <p className="mt-1 text-xl font-extrabold text-gray-900">
              ₹{order.total.toFixed(2)}
            </p>
          </div>

          <Link
            href={`/account/orders/${encodeURIComponent(order.id)}`}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-800 sm:w-auto"
          >
            View Details
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
