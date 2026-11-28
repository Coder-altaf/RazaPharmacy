"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { ArrowLeft, MapPin, Phone, Pencil } from "lucide-react";

import PaymentCard, {
  type PaymentMethodType,
} from "@/components/payment/PaymentCard";

import PaymentStatus, {
  type PaymentStatusType,
} from "@/components/payment/PaymentStatus";

import { CheckoutSteps } from "@/components/checkout/CheckoutSteps";

import type { DeliveryAddress } from "@/context/LocationContext";

import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

import { saveOrder, type StoredOrder } from "@/lib/orders";

export default function CheckoutPaymentPage() {
  const router = useRouter();

  // Logged-in user
  const { user, isLoading: authLoading } = useAuth();

  // Cart details
  const { cartItems, cartTotal, isLoaded, clearCart } = useCart();

  const orderPlacedRef = useRef(false);

  const [address, setAddress] = useState<DeliveryAddress | null>(null);

  const [payment, setPayment] = useState<PaymentMethodType>("COD");

  const [status, setStatus] = useState<PaymentStatusType>("INFO");

  const [message, setMessage] = useState(
    "Select a payment method to continue.",
  );

  const [loading, setLoading] = useState(false);

  // Load delivery address
  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    if (!isLoaded || orderPlacedRef.current) return;

    if (cartItems.length === 0) {
      router.replace("/cart");
      return;
    }

    const savedAddress = sessionStorage.getItem("mediheal-checkout-address");

    if (!savedAddress) {
      router.replace("/checkout/address");
      return;
    }

    try {
      const parsedAddress = JSON.parse(savedAddress) as DeliveryAddress;

      if (
        !parsedAddress.name ||
        !parsedAddress.phone ||
        !parsedAddress.address ||
        !parsedAddress.city ||
        !parsedAddress.pincode
      ) {
        throw new Error("Invalid delivery address");
      }

      setAddress(parsedAddress);
    } catch {
      sessionStorage.removeItem("mediheal-checkout-address");

      router.replace("/checkout/address");

      return;
    }

    const savedPayment = sessionStorage.getItem("mediheal-payment-method");

    if (
      savedPayment === "COD" ||
      savedPayment === "UPI" ||
      savedPayment === "CARD" ||
      savedPayment === "NETBANKING"
    ) {
      setPayment(savedPayment);
    }
  }, [router, cartItems.length, isLoaded, authLoading, user]);

  // Confirm payment
  const handleConfirmPayment = () => {
    if (authLoading) return;

    if (!user) {
      router.push("/login");
      return;
    }

    if (loading || !address || !isLoaded) return;

    if (cartItems.length === 0) {
      setStatus("INFO");
      setMessage("Your cart is empty.");
      return;
    }

    sessionStorage.setItem("mediheal-payment-method", payment);

    // Cash on Delivery
    if (payment === "COD") {
      handlePlaceOrder();
      return;
    }

    // Online payment not connected
    setStatus("INFO");

    setMessage(
      `${payment} payment gateway is not connected yet. Please select Cash on Delivery.`,
    );
  };

  // Create order
  const handlePlaceOrder = () => {
    if (authLoading) return;

    if (!user) {
      router.push("/login");
      return;
    }

    if (
      loading ||
      !address ||
      !isLoaded ||
      cartItems.length === 0 ||
      orderPlacedRef.current
    ) {
      return;
    }

    if (payment !== "COD") {
      setStatus("INFO");

      setMessage(
        "Online payment is not available yet. Please select Cash on Delivery.",
      );

      return;
    }

    setLoading(true);

    setStatus("INFO");

    setMessage("Placing your order. Please wait...");

    try {
      const now = new Date();

      const orderId = `MH${now.getTime()}`;

      const orderDate = now.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

      const estimatedDate = new Date(now);

      estimatedDate.setDate(estimatedDate.getDate() + 5);

      const estimatedDelivery = estimatedDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

      // Prepare order items
      const orderItems = cartItems.map((product) => {
        const productData = product as typeof product & {
          image?: string;
          imageUrl?: string;
          thumbnail?: string;
          images?: string[];
        };

        const productImage =
          productData.image ||
          productData.imageUrl ||
          productData.thumbnail ||
          productData.images?.[0] ||
          "/images/products/medicine-placeholder.png";

        return {
          id: String(product.id),
          name: product.name,
          image: productImage,
          quantity: product.quantity,
          price: product.price,
        };
      });

      // Prepare delivery address
      const orderAddress = [
        address.address,
        address.landmark,
        address.city,
        address.state,
        address.pincode,
      ]
        .filter(Boolean)
        .join(", ");

      // Create order object
      const newOrder: StoredOrder = {
        id: orderId,

        // Important: Logged-in user details
        userId: user.id,
        customerEmail: user.email,

        date: orderDate,
        orderDate,

        items: orderItems,

        subtotal: cartTotal,
        deliveryCharge: 0,
        discount: 0,
        total: cartTotal,

        status: "PROCESSING",

        paymentMethod: "Cash on Delivery",
        paymentStatus: "Pending",

        customerName: address.name,
        phone: address.phone,
        address: orderAddress,

        estimatedDelivery,
      };

      // Save order in LocalStorage
      const isOrderSaved = saveOrder(newOrder);

      if (!isOrderSaved) {
        throw new Error("Order could not be saved.");
      }

      // Save latest order ID for success page
      sessionStorage.setItem("mediheal-latest-order", orderId);

      sessionStorage.setItem("mediheal-payment-method", "COD");

      // Prevent duplicate order and empty cart redirect
      orderPlacedRef.current = true;

      // Clear cart
      clearCart();

      // Navigate to success page
      router.push("/checkout/success");
    } catch (error) {
      console.error("Order creation failed:", error);

      orderPlacedRef.current = false;

      setLoading(false);

      setStatus("INFO");

      setMessage("Unable to place your order. Please try again.");
    }
  };

  // Loading screen
  if (authLoading || !user || !isLoaded || !address) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-gray-50 px-4">
        <p className="text-sm font-medium text-gray-500">Loading checkout...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        {/* Page Heading */}
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-widest text-green-700">
            MediHeal Pharmacy
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-gray-900">
            Payment
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Select your preferred payment method.
          </p>
        </div>

        <CheckoutSteps currentStep={2} />

        <div className="mt-8 grid gap-6">
          {/* Delivery Address */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 font-bold text-gray-900">
                <MapPin size={20} className="text-green-700" />
                Delivery Address
              </h2>

              <button
                type="button"
                disabled={loading}
                onClick={() => router.push("/checkout/address")}
                className="flex items-center gap-1.5 text-sm font-semibold text-green-700 transition hover:text-green-800 disabled:opacity-50"
              >
                <Pencil size={15} />
                Change
              </button>
            </div>

            <div className="mt-4 rounded-xl border border-gray-100 bg-gray-50 p-4">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <p className="font-bold text-gray-900">{address.name}</p>

                {address.label && (
                  <span className="rounded-md bg-green-100 px-2 py-1 text-xs font-semibold text-green-800">
                    {address.label}
                  </span>
                )}
              </div>

              <p className="text-sm leading-6 text-gray-600">
                {address.address}
              </p>

              {address.landmark && (
                <p className="mt-1 text-sm text-gray-500">
                  Landmark: {address.landmark}
                </p>
              )}

              <p className="mt-1 text-sm text-gray-600">
                {address.city}, {address.state} - {address.pincode}
              </p>

              <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                <Phone size={15} className="text-green-700" />
                {address.phone}
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="mb-5 text-lg font-bold text-gray-900">
              Select Payment Method
            </h2>

            <PaymentCard
              selectedMethod={payment}
              onSelectMethod={(method) => {
                setPayment(method);

                sessionStorage.setItem("mediheal-payment-method", method);

                setStatus("INFO");

                setMessage(
                  method === "COD"
                    ? "Cash on Delivery selected. Click Continue to place your order."
                    : `${method} selected. Online payment is not connected yet.`,
                );
              }}
              onConfirmPayment={handleConfirmPayment}
              onBack={() => router.push("/checkout/address")}
              loading={loading}
            />
          </div>

          {/* Payment Status */}
          <PaymentStatus status={status} message={message} />

          {/* COD Notice */}
          <div className="rounded-xl border border-green-200 bg-green-50 p-4">
            <p className="text-sm leading-6 text-green-800">
              Cash on Delivery: Pay the order amount when your medicines are
              delivered to your address.
            </p>
          </div>

          {/* Back Button */}
          <div className="flex justify-start">
            <button
              type="button"
              disabled={loading}
              onClick={() => router.push("/checkout/address")}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
            >
              <ArrowLeft size={17} />
              Back
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
