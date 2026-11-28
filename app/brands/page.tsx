import Link from "next/link";
import { ArrowRight, Package, Store } from "lucide-react";

import { products } from "@/data/products";

function createSlug(brand: string) {
  return brand
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function BrandsPage() {
  // Generate unique brands from existing products
  const brands = Array.from(
    new Map(
      products
        .filter((product) => product.brand?.trim())
        .map((product) => [
          product.brand.trim().toLowerCase(),
          product.brand.trim(),
        ]),
    ).values(),
  )
    .map((brand) => {
      const brandProducts = products.filter(
        (product) => product.brand.trim().toLowerCase() === brand.toLowerCase(),
      );

      return {
        id: createSlug(brand),
        name: brand,
        slug: createSlug(brand),
        count: brandProducts.length,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-emerald-700 to-teal-600 px-4 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-emerald-100">
            MediHeal Pharmacy
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">Explore Our Brands</h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-emerald-50 sm:text-base">
            Discover healthcare products from brands available in our pharmacy.
          </p>
        </div>
      </section>

      {/* Brands Section */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-7">
          <h2 className="text-xl font-bold text-slate-900">All Brands</h2>

          <p className="mt-1 text-sm text-slate-500">
            {brands.length} {brands.length === 1 ? "Brand" : "Brands"} available
          </p>
        </div>

        {brands.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                href={`/brands/${brand.slug}`}
                aria-label={`Explore ${brand.name}, ${brand.count} products`}
                className="group rounded-2xl border border-slate-100 bg-white p-5 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg sm:p-6"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-100">
                  <Store size={27} />
                </div>

                <h3 className="mt-5 text-base font-bold text-slate-900">
                  {brand.name}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {brand.count} {brand.count === 1 ? "Product" : "Products"}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-semibold text-emerald-700">
                    Explore Brand
                  </span>

                  <ArrowRight
                    size={17}
                    className="text-emerald-600 transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
            <Package size={40} className="mx-auto text-slate-300" />

            <h3 className="mt-4 text-lg font-bold text-slate-800">
              No Brands Available
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Brands will appear here when products are added to the catalogue.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
