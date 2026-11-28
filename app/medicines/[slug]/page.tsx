import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Package,
  ShieldCheck,
  Pill,
  Star,
} from "lucide-react";

import { products } from "@/data/products";

import Breadcrumb from "@/components/common/Breadcrumb";
import Badge from "@/components/common/Badge";

interface MedicineDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate medicine URLs
export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function MedicineDetailsPage({
  params,
}: MedicineDetailsPageProps) {
  const { slug } = await params;

  // Find medicine using slug
  const medicine = products.find((product) => product.slug === slug);

  // Show 404 if medicine does not exist
  if (!medicine) {
    notFound();
  }

  const discount =
    medicine.originalPrice && medicine.originalPrice > medicine.price
      ? Math.round(
          ((medicine.originalPrice - medicine.price) / medicine.originalPrice) *
            100,
        )
      : 0;

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: "Medicines", href: "/medicines" },
            { label: medicine.category, href: "/medicines" },
            { label: medicine.name },
          ]}
        />

        {/* Product Details */}
        <div className="mt-6 grid grid-cols-1 gap-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:grid-cols-2 md:p-8">
          {/* Product Image */}
          <div className="flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl bg-gray-50 p-6 sm:min-h-[450px]">
            {medicine.images?.[0] ? (
              <img
                src={medicine.images[0]}
                alt={medicine.name}
                className="max-h-[420px] w-full object-contain"
              />
            ) : (
              <Pill size={100} className="text-green-200" />
            )}
          </div>

          {/* Product Information */}
          <div className="flex flex-col">
            {/* Category */}
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="success">{medicine.category}</Badge>

              {medicine.prescriptionRequired && (
                <Badge variant="warning">Prescription Required</Badge>
              )}
            </div>

            {/* Name */}
            <h1 className="mt-4 text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl">
              {medicine.name}
            </h1>

            {/* Brand */}
            {medicine.brand && (
              <p className="mt-2 text-sm text-gray-500">
                Brand:{" "}
                <span className="font-semibold text-gray-700">
                  {medicine.brand}
                </span>
              </p>
            )}

            {/* Rating */}
            <div className="mt-4 flex items-center gap-2">
              <div className="flex items-center gap-1 rounded-md bg-green-50 px-2 py-1 text-sm font-semibold text-green-700">
                <Star size={15} className="fill-green-600" />
                {medicine.rating}
              </div>

              <span className="text-sm text-gray-500">Customer Rating</span>
            </div>

            {/* Price */}
            <div className="mt-6 border-y border-gray-100 py-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-3xl font-extrabold text-gray-900">
                  ₹{medicine.price}
                </span>

                {medicine.originalPrice &&
                  medicine.originalPrice > medicine.price && (
                    <>
                      <span className="text-lg text-gray-400 line-through">
                        ₹{medicine.originalPrice}
                      </span>

                      <Badge variant="danger">{discount}% OFF</Badge>
                    </>
                  )}
              </div>

              <p className="mt-2 text-xs text-gray-500">
                Inclusive of applicable taxes, subject to product details.
              </p>
            </div>

            {/* Stock */}
            <div className="mt-5 flex items-center gap-2">
              {medicine.stock > 0 ? (
                <>
                  <CheckCircle2 size={19} className="text-green-600" />
                  <span className="text-sm font-semibold text-green-700">
                    Available in Stock
                  </span>
                </>
              ) : (
                <>
                  <Package size={19} className="text-red-500" />
                  <span className="text-sm font-semibold text-red-600">
                    Currently Out of Stock
                  </span>
                </>
              )}
            </div>

            {/* Prescription Notice */}
            {medicine.prescriptionRequired && (
              <div className="mt-5 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                <ShieldCheck size={22} className="shrink-0 text-amber-700" />

                <div>
                  <h3 className="text-sm font-bold text-amber-900">
                    Prescription Required
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-amber-800">
                    A valid doctor&apos;s prescription is required before
                    purchasing this medicine.
                  </p>
                </div>
              </div>
            )}

            {/* Description */}
            <div className="mt-6">
              <h2 className="text-lg font-bold text-gray-900">
                Product Description
              </h2>

              <p className="mt-2 whitespace-pre-line text-sm leading-7 text-gray-600">
                {medicine.description}
              </p>
            </div>

            {/* Navigation */}
            <div className="mt-8">
              <Link
                href="/medicines"
                className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800"
              >
                <ArrowLeft size={18} />
                Back to Medicines
              </Link>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-100 bg-white p-5">
            <ShieldCheck size={25} className="text-green-600" />
            <h3 className="mt-3 font-bold text-gray-900">Quality Products</h3>
            <p className="mt-1 text-sm text-gray-500">
              Check product details before purchase.
            </p>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-5">
            <Package size={25} className="text-green-600" />
            <h3 className="mt-3 font-bold text-gray-900">
              Product Availability
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Availability is based on current stock data.
            </p>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-5">
            <Pill size={25} className="text-green-600" />
            <h3 className="mt-3 font-bold text-gray-900">
              Medicine Information
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Follow your healthcare professional&apos;s advice.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
