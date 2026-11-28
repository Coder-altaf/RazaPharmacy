import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";

import { products } from "@/data/products";

interface EquipmentDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function EquipmentDetailsPage({
  params,
}: EquipmentDetailsPageProps) {
  const { slug } = await params;

  const product = products.find(
    (item) =>
      item.slug === slug && item.category.toLowerCase() === "medical equipment",
  );

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/equipment"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-emerald-700"
        >
          <ArrowLeft size={18} />
          Back to Medical Equipment
        </Link>

        <div className="grid gap-8 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-6 lg:grid-cols-2 lg:gap-12 lg:p-10">
          <div className="flex items-center justify-center">
            <div className="relative aspect-square w-full max-w-lg overflow-hidden rounded-2xl bg-slate-50">
              {product.images?.[0] ? (
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-6 sm:p-10"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-slate-400">
                  No image available
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <span className="mb-3 w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
              {product.category}
            </span>

            <p className="text-sm font-semibold text-emerald-700">
              {product.brand}
            </p>

            <h1 className="mt-2 text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-2">
              <div className="flex items-center gap-1 text-amber-500">
                <Star size={17} fill="currentColor" />
                <span className="font-bold">{product.rating}</span>
              </div>

              <span className="text-sm text-slate-400">
                ({product.reviews} reviews)
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-bold text-slate-900">
                ₹{product.price}
              </span>

              {product.originalPrice > product.price && (
                <>
                  <span className="text-lg text-slate-400 line-through">
                    ₹{product.originalPrice}
                  </span>

                  <span className="rounded-md bg-emerald-50 px-2 py-1 text-sm font-bold text-emerald-700">
                    {Math.round(
                      ((product.originalPrice - product.price) /
                        product.originalPrice) *
                        100,
                    )}
                    % OFF
                  </span>
                </>
              )}
            </div>

            <p className="mt-6 text-sm leading-7 text-slate-600">
              {product.description}
            </p>

            <div className="mt-6 rounded-xl bg-slate-50 p-4">
              <div className="flex items-center gap-2">
                <CheckCircle2
                  size={19}
                  className={
                    product.stock > 0 ? "text-emerald-600" : "text-red-500"
                  }
                />

                <span
                  className={`text-sm font-semibold ${
                    product.stock > 0 ? "text-emerald-700" : "text-red-500"
                  }`}
                >
                  {product.stock > 0
                    ? `In Stock (${product.stock} available)`
                    : "Currently Out of Stock"}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                <ShieldCheck size={18} className="text-emerald-600" />
                Trusted healthcare products
              </div>

              <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                <Truck size={18} className="text-emerald-600" />
                Delivery availability depends on your location
              </div>
            </div>

            {product.prescriptionRequired && (
              <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
                Prescription is required for this product.
              </p>
            )}

            <p className="mt-5 text-xs text-slate-400">
              Product ID: {product.id}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
