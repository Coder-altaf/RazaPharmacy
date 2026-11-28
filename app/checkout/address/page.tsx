"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { CheckoutSteps } from "@/components/checkout/CheckoutSteps";

import AddressSelector from "@/components/location/AddressSelector";
import { useLocationContext } from "@/context/LocationContext";
import { useCart } from "@/context/CartContext";

// Common Components
import Button from "@/components/common/Button";
import Breadcrumb from "@/components/common/Breadcrumb";
import Badge from "@/components/common/Badge";

export default function CheckoutAddressPage() {
  const router = useRouter();

  const { selectedAddress, isLoaded } = useLocationContext();
  const { cartItems } = useCart();

  const [error, setError] = useState("");

  const handleContinue = () => {
    if (!isLoaded) return;
    if (cartItems.length === 0) {
      router.push("/cart");
      return;
    }

    if (!selectedAddress) {
      setError("Please select or add a delivery address.");
      return;
    }

    sessionStorage.setItem(
      "mediheal-checkout-address",
      JSON.stringify(selectedAddress),
    );

    router.push("/checkout/payment");
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:py-10">
      <div className="mx-auto max-w-4xl">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: "Cart", href: "/cart" },
            { label: "Checkout", href: "/checkout" },
            { label: "Delivery Address" },
          ]}
        />

        {/* Page Heading */}
        <div className="mb-8">
          <Badge variant="success">MediHeal Pharmacy</Badge>

          <h1 className="mt-3 text-3xl font-extrabold text-gray-900">
            Delivery Address
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Select where you want your order delivered.
          </p>
        </div>

        {/* Checkout Steps */}
        <CheckoutSteps currentStep={1} />

        {/* Address Selection Card */}
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
              <MapPin size={22} />
            </div>

            <div className="min-w-0">
              <h2 className="text-lg font-bold text-gray-900">
                Your Delivery Addresses
              </h2>

              <p className="text-sm text-gray-500">
                Choose an existing address or add a new one.
              </p>
            </div>
          </div>

          {/* Address Selector */}
          <AddressSelector />

          {/* Selected Address */}
          {selectedAddress && (
            <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="flex items-center gap-2 text-sm font-bold text-green-800">
                  <CheckCircle2 size={18} />
                  Selected Delivery Address
                </p>

                <Badge variant="success" size="sm">
                  Selected
                </Badge>
              </div>

              <p className="font-semibold text-gray-900">
                {selectedAddress.name}
              </p>

              <p className="mt-1 text-sm text-gray-600">
                {selectedAddress.address}
              </p>

              {selectedAddress.landmark && (
                <p className="mt-1 text-sm text-gray-600">
                  Landmark: {selectedAddress.landmark}
                </p>
              )}

              <p className="mt-1 text-sm text-gray-600">
                {selectedAddress.city}, {selectedAddress.state} -{" "}
                {selectedAddress.pincode}
              </p>

              <p className="mt-1 text-sm text-gray-600">
                Phone: {selectedAddress.phone}
              </p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
            >
              {error}
            </div>
          )}

          {/* Continue Button */}
          <Button
            type="button"
            variant="secondary"
            size="lg"
            fullWidth
            rightIcon={<ArrowRight size={18} />}
            className="mt-7 rounded-xl"
            onClick={handleContinue}
          >
            Continue to Payment
          </Button>
        </div>

        {/* Back Button */}
        <Button
          type="button"
          variant="ghost"
          size="md"
          className="mt-5 px-0"
          leftIcon={<ArrowLeft size={17} />}
          onClick={() => router.push("/checkout")}
        >
          Back to Checkout
        </Button>
      </div>
    </main>
  );
}
