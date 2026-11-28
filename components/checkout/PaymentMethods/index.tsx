"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import PaymentCard, {
  type PaymentMethodType,
} from "@/components/payment/PaymentCard";

import PaymentStatus, {
  type PaymentStatusType,
} from "@/components/payment/PaymentStatus";

export default function PaymentPage() {
  const router = useRouter();

  const [selectedMethod, setSelectedMethod] =
    useState<PaymentMethodType>("UPI");

  const [status, setStatus] = useState<PaymentStatusType>("INFO");

  const [message, setMessage] = useState(
    "Select a payment method to continue.",
  );

  const [loading, setLoading] = useState(false);

  const handleConfirmPayment = (details?: { upiId?: string }) => {
    if (loading) return;

    setLoading(true);
    setStatus("INFO");

    if (selectedMethod === "COD") {
      setMessage(
        "Cash on Delivery selected. Order placement backend is not connected yet.",
      );
    } else {
      setMessage(
        `${selectedMethod} selected. ${
          details?.upiId ? `UPI ID: ${details.upiId}. ` : ""
        }Payment gateway is not connected yet. No payment has been made.`,
      );
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-50 py-8 sm:py-12">
      <div className="mx-auto max-w-3xl space-y-5 px-4 sm:px-6">
        <div>
          <Link
            href="/checkout/address"
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-emerald-700"
          >
            <ArrowLeft size={17} />
            Back to Address
          </Link>

          <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
            Payment
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Complete your checkout by selecting a payment method.
          </p>
        </div>

        <PaymentCard
          selectedMethod={selectedMethod}
          onSelectMethod={(method) => {
            setSelectedMethod(method);
            setStatus("INFO");
            setMessage(`${method} payment method selected.`);
          }}
          onConfirmPayment={handleConfirmPayment}
          onBack={() => router.push("/checkout/address")}
          loading={loading}
        />

        <PaymentStatus status={status} message={message} />

        <div className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
          <ShieldCheck size={25} className="shrink-0 text-emerald-600" />

          <div>
            <h3 className="text-sm font-bold text-emerald-800">
              Secure Checkout
            </h3>

            <p className="mt-1 text-xs text-emerald-700">
              Your payment information should be handled by a verified payment
              gateway.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
