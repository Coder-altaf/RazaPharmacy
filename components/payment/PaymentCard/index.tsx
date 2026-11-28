"use client";

import { useState } from "react";
import {
  Smartphone,
  CreditCard,
  Landmark,
  Banknote,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";

export type PaymentMethodType = "UPI" | "CARD" | "NETBANKING" | "COD";

interface PaymentCardProps {
  selectedMethod: PaymentMethodType;
  onSelectMethod: (method: PaymentMethodType) => void;
  onConfirmPayment: (details?: { upiId?: string }) => void;
  onBack?: () => void;
  loading?: boolean;
}

const paymentOptions = [
  {
    id: "UPI",
    title: "UPI Payment",
    description: "Google Pay, PhonePe, Paytm, BHIM",
    icon: Smartphone,
  },
  {
    id: "CARD",
    title: "Credit / Debit Card",
    description: "Visa, Mastercard, RuPay",
    icon: CreditCard,
  },
  {
    id: "NETBANKING",
    title: "Net Banking",
    description: "Pay using your bank account",
    icon: Landmark,
  },
  {
    id: "COD",
    title: "Cash on Delivery",
    description: "Pay when your order arrives",
    icon: Banknote,
  },
] as const;

export default function PaymentCard({
  selectedMethod,
  onSelectMethod,
  onConfirmPayment,
  onBack,
  loading = false,
}: PaymentCardProps) {
  const [upiId, setUpiId] = useState("");
  const [error, setError] = useState("");

  const handleConfirm = () => {
    setError("");

    if (selectedMethod === "UPI") {
      const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/;

      if (!upiRegex.test(upiId.trim())) {
        setError("Please enter a valid UPI ID.");
        return;
      }

      onConfirmPayment({ upiId: upiId.trim() });
      return;
    }

    onConfirmPayment();
  };

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Select Payment Method
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Choose how you want to pay.
          </p>
        </div>

        <ShieldCheck className="text-emerald-600" size={25} />
      </div>

      <div className="space-y-3">
        {paymentOptions.map((option) => {
          const Icon = option.icon;
          const active = selectedMethod === option.id;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => {
                setError("");
                onSelectMethod(option.id);
              }}
              className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                active
                  ? "border-emerald-600 bg-emerald-50"
                  : "border-gray-200 hover:border-emerald-300"
              }`}
            >
              <Icon
                size={24}
                className={active ? "text-emerald-700" : "text-gray-500"}
              />

              <div className="flex-1">
                <p className="font-semibold text-gray-900">{option.title}</p>
                <p className="mt-1 text-xs text-gray-500">
                  {option.description}
                </p>
              </div>

              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                  active ? "border-emerald-600" : "border-gray-300"
                }`}
              >
                {active && (
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
                )}
              </span>
            </button>
          );
        })}
      </div>

      {selectedMethod === "UPI" && (
        <div className="mt-5">
          <label
            htmlFor="upiId"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Enter UPI ID
          </label>

          <input
            id="upiId"
            type="text"
            value={upiId}
            onChange={(e) => {
              setUpiId(e.target.value);
              setError("");
            }}
            placeholder="example@okaxis"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-600"
          />

          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        </div>
      )}

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700"
          >
            <ArrowLeft size={17} />
            Back
          </button>
        )}

        <button
          type="button"
          onClick={handleConfirm}
          disabled={loading}
          className="flex flex-1 items-center justify-center rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Please wait..." : "Continue"}
        </button>
      </div>
    </section>
  );
}
