import Link from "next/link";
import Image from "next/image";
import { ArrowRight, SlidersHorizontal, Star } from "lucide-react";

import { products } from "@/data/products";

export default function EquipmentPage() {
  const equipmentProducts = products.filter(
    (product) => product.category.toLowerCase() === "medical equipment",
  );

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-r from-emerald-700 to-teal-600 px-4 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-emerald-100">
            MediHeal Pharmacy
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">Medical Equipment</h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-emerald-50 sm:text-base">
            Explore essential medical equipment and healthcare devices for your
            everyday health needs.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Medical Equipment Products
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {equipmentProducts.length} products available
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
            <SlidersHorizontal size={17} />
            <span>All Equipment</span>
          </div>
        </div>

        {equipmentProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {equipmentProducts.map((product) => (
              <Link
                key={product.id}
                href={`/equipment/${product.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-square overflow-hidden bg-slate-100 p-4">
                  {product.images?.[0] ? (
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-contain p-3 transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-slate-400">
                      No image available
                    </div>
                  )}

                  {product.bestseller && (
                    <span className="absolute left-3 top-3 rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                      BESTSELLER
                    </span>
                  )}
                </div>

                <div className="p-3 sm:p-4">
                  <p className="mb-1 text-xs font-medium text-emerald-700">
                    {product.brand}
                  </p>

                  <h3 className="line-clamp-2 min-h-10 text-sm font-semibold text-slate-800">
                    {product.name}
                  </h3>

                  <div className="mt-2 flex items-center gap-1 text-xs text-amber-500">
                    <Star size={13} fill="currentColor" />
                    <span className="font-semibold">{product.rating}</span>
                    <span className="text-slate-400">
                      ({product.reviews} reviews)
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-lg font-bold text-slate-900">
                      ₹{product.price}
                    </span>

                    {product.originalPrice > product.price && (
                      <span className="text-xs text-slate-400 line-through">
                        ₹{product.originalPrice}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span
                      className={`text-xs font-medium ${
                        product.stock > 0 ? "text-emerald-600" : "text-red-500"
                      }`}
                    >
                      {product.stock > 0 ? "In Stock" : "Out of Stock"}
                    </span>

                    <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700">
                      View Details
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
            <h3 className="text-lg font-bold text-slate-800">
              No equipment products found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Medical equipment products will appear here when added to the
              product catalogue.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
