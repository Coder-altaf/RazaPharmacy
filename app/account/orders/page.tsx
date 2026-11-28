"use client";

import { useCallback, useEffect, useState } from "react";
import { Package, ShoppingBag, RefreshCw, LogIn } from "lucide-react";
import Link from "next/link";

import OrderCard, {
  type CustomerOrder,
} from "@/components/account/OrderCard";

import { getOrders } from "@/lib/orders";
import { useAuth } from "@/context/AuthContext";

export default function OrdersPage() {
  const { user, isLoading: authLoading } = useAuth();

  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load only logged-in user's orders
  const loadOrders = useCallback(() => {
    if (!user) {
      setOrders([]);
      setIsLoaded(true);
      return;
    }

    const savedOrders = getOrders(user.id);

    const formattedOrders: CustomerOrder[] = savedOrders.map((order) => ({
      id: order.id,
      date: order.date,
      items: order.items.map((item) => `${item.name} × ${item.quantity}`),
      total: order.total,
      status:
        order.status === "PROCESSING"
          ? "Processing"
          : order.status === "SHIPPED"
            ? "Shipped"
            : order.status === "DELIVERED"
              ? "Delivered"
              : "Cancelled",
    }));

    setOrders(formattedOrders);
    setIsLoaded(true);
  }, [user]);

  useEffect(() => {
    if (authLoading) return;

    setIsLoaded(false);
    loadOrders();

    window.addEventListener("focus", loadOrders);
    window.addEventListener("mediheal-orders-updated", loadOrders);

    return () => {
      window.removeEventListener("focus", loadOrders);
      window.removeEventListener("mediheal-orders-updated", loadOrders);
    };
  }, [authLoading, loadOrders]);

  // Loading
  if (authLoading || !isLoaded) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-green-700 border-t-transparent" />
      </div>
    );
  }

  return (
    <main className="min-h-[70vh] bg-gray-50 px-3 py-5 sm:px-5 sm:py-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-700">
                <Package size={21} />
              </div>

              <h1 className="text-xl font-extrabold text-gray-900 sm:text-2xl">
                My Orders
              </h1>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              Track your orders and check their delivery status.
            </p>
          </div>

          {user && (
            <div className="flex w-fit items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-green-800">
              <ShoppingBag size={19} />

              <span className="text-sm font-bold">
                {orders.length} {orders.length === 1 ? "Order" : "Orders"}
              </span>
            </div>
          )}
        </div>

        {/* Not Logged In */}
        {!user ? (
          <div className="rounded-2xl border border-gray-100 bg-white px-5 py-14 text-center shadow-sm sm:py-20">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-700">
              <LogIn size={29} />
            </div>

            <h2 className="mt-5 text-lg font-extrabold text-gray-900">
              Please Login
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
              Please login to your account to view your orders.
            </p>

            <Link
              href="/login"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-green-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-800"
            >
              Login Now
            </Link>
          </div>
        ) : orders.length > 0 ? (
          /* Orders List */
          <div className="space-y-4">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        ) : (
          /* Empty Orders */
          <div className="rounded-2xl border border-gray-100 bg-white px-5 py-14 text-center shadow-sm sm:py-20">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-700">
              <ShoppingBag size={29} />
            </div>

            <h2 className="mt-5 text-lg font-extrabold text-gray-900">
              No Orders Yet
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
              You haven't placed any orders yet. Start shopping and your orders
              will appear here.
            </p>

            <Link
              href="/medicines"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-green-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-800"
            >
              Start Shopping
            </Link>
          </div>
        )}

        {/* Footer Note */}
        {user && orders.length > 0 && (
          <div className="mt-6 flex items-center gap-2 rounded-xl border border-gray-100 bg-white px-4 py-3 text-xs text-gray-500">
            <RefreshCw size={14} className="shrink-0 text-green-700" />
            Your order status is updated automatically when you revisit this
            page.
          </div>
        )}
      </div>
    </main>
  );
}
