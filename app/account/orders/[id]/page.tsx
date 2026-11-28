"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import {
  ArrowLeft,
  PackageX,
  XCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import OrderDetails from "@/components/orders/OrderDetails";
import OrderTracking from "@/components/orders/OrderTracking";

import {
  getOrderById,
  updateOrderStatus,
  type StoredOrder,
} from "@/lib/orders";

export default function OrderDetailsPage() {
  const params = useParams<{ id: string }>();
  const orderId = params.id;

  const [order, setOrder] = useState<StoredOrder | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [cancelMessage, setCancelMessage] = useState("");

  useEffect(() => {
    if (!orderId) {
      setIsLoaded(true);
      return;
    }

    const loadOrder = () => {
      const savedOrder = getOrderById(orderId);
      setOrder(savedOrder ?? null);
      setIsLoaded(true);
    };

    loadOrder();

    window.addEventListener("mediheal-orders-updated", loadOrder);

    return () => {
      window.removeEventListener("mediheal-orders-updated", loadOrder);
    };
  }, [orderId]);

  const handleCancelOrder = () => {
    if (!order || order.status !== "PROCESSING") return;

    const confirmed = window.confirm(
      `Are you sure you want to cancel order ${order.id}?`,
    );

    if (!confirmed) return;

    updateOrderStatus(order.id, "CANCELLED");

    setOrder({
      ...order,
      status: "CANCELLED",
    });

    setCancelMessage("Your order has been cancelled successfully.");
  };

  if (!isLoaded) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-gray-50">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
      </main>
    );
  }

  if (!order) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm sm:p-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <PackageX size={30} />
          </div>

          <h1 className="mt-5 text-xl font-extrabold text-gray-900">
            Order Not Found
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Sorry, we couldn't find the order you're looking for. Please check
            your order ID and try again.
          </p>

          <Link
            href="/account/orders"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-800"
          >
            <ArrowLeft size={17} />
            Back to My Orders
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-3 py-5 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-5xl">
        {/* Back Navigation */}
        <Link
          href="/account/orders"
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-green-700"
        >
          <ArrowLeft size={17} />
          Back to My Orders
        </Link>

        {/* Header */}
        <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Order Information
              </p>

              <h1 className="mt-1 break-all text-xl font-extrabold text-gray-900 sm:text-2xl">
                Order Details
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Order ID:{" "}
                <span className="font-bold text-gray-800">{order.id}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold ${
                  order.status === "PROCESSING"
                    ? "bg-amber-50 text-amber-700"
                    : order.status === "SHIPPED"
                      ? "bg-blue-50 text-blue-700"
                      : order.status === "DELIVERED"
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                }`}
              >
                {order.status === "CANCELLED" ? (
                  <XCircle size={14} />
                ) : (
                  <CheckCircle2 size={14} />
                )}
                {order.status}
              </span>

              {order.status === "PROCESSING" && (
                <button
                  type="button"
                  onClick={handleCancelOrder}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-xs font-bold text-red-600 transition hover:border-red-600 hover:bg-red-50 sm:text-sm"
                >
                  <XCircle size={16} />
                  Cancel Order
                </button>
              )}
            </div>
          </div>

          {/* Cancel Success Message */}
          {cancelMessage && (
            <div className="mt-5 flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-800">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
              <span>{cancelMessage}</span>
            </div>
          )}

          {/* Cancelled Notice */}
          {order.status === "CANCELLED" && (
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4">
              <AlertCircle size={20} className="mt-0.5 shrink-0 text-red-600" />

              <div>
                <p className="text-sm font-bold text-red-700">
                  This order has been cancelled
                </p>

                <p className="mt-1 text-xs leading-5 text-red-600">
                  This order is no longer being processed. The order record
                  remains available in your order history.
                </p>
              </div>
            </div>
          )}

          {order.status === "SHIPPED" && (
            <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs leading-5 text-blue-700">
              This order has already been shipped. Please contact customer
              support if you need help.
            </div>
          )}
        </div>

        {/* Page Description */}
        <div className="mb-5">
          <h2 className="text-lg font-extrabold text-gray-900 sm:text-xl">
            Order Summary
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            View your items, payment information and delivery progress.
          </p>
        </div>

        {/* Order Content */}
        <div className="grid min-w-0 gap-5 lg:grid-cols-[1fr_0.85fr] lg:gap-6">
          <div className="min-w-0">
            <OrderDetails
              order={{
                id: order.id,
                orderDate: order.orderDate,
                status: order.status,
                items: order.items,
                subtotal: order.subtotal,
                deliveryCharge: order.deliveryCharge,
                discount: order.discount,
                total: order.total,
                paymentMethod: order.paymentMethod,
                paymentStatus: order.paymentStatus,
                customerName: order.customerName,
                phone: order.phone,
                address: order.address,
                estimatedDelivery: order.estimatedDelivery,
              }}
            />
          </div>

          <div className="min-w-0">
            <OrderTracking
              status={order.status}
              orderDate={order.orderDate}
              estimatedDelivery={order.estimatedDelivery}
            />
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-6">
          <Link
            href="/account/orders"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-gray-700 shadow-sm transition hover:border-green-600 hover:text-green-700 sm:w-auto"
          >
            <ArrowLeft size={16} />
            Back to My Orders
          </Link>
        </div>
      </div>
    </main>
  );
}
