
import { Tag, Sparkles } from "lucide-react";

import OfferGrid from "@/components/offers/OfferGrid";

export default function OffersPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Offers Hero */}
        <section className="mb-10 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-green-600 px-6 py-10 text-white sm:px-10 sm:py-14">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
              <Sparkles size={16} />
              Special Deals at MediHeal
            </div>

            <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
              Healthcare Offers
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-6 text-blue-50 sm:text-base">
              Explore discounted healthcare and wellness essentials.
              Get more value on your healthcare shopping with
              MediHeal&apos;s special offers.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 font-semibold">
              <Tag size={19} />
              Save more on selected products
            </div>
          </div>
        </section>

        {/* Offers Grid */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              All Available Offers
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Explore products with active price discounts.
            </p>
          </div>

          <OfferGrid />
        </section>
      </div>
    </main>
  );
}

