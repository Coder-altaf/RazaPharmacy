import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Package, Star } from "lucide-react";

import { products } from "@/data/products";

interface BrandDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

function createSlug(brand: string) {
  return brand
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default async function BrandDetailsPage({
  params,
}: BrandDetailsPageProps) {
  const { slug } = await params;

  // Find brand using product data
  const matchedProduct = products.find(
    (product) => product.brand?.trim() && createSlug(product.brand) === slug,
  );

  if (!matchedProduct) {
    notFound();
  }

  const brandName = matchedProduct.brand.trim();

  // Get all products belonging to this brand
  const brandProducts = products.filter(
    (product) => product.brand.trim().toLowerCase() === brandName.toLowerCase(),
  );

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Brand Header */}
      <section className="bg-gradient-to-r from-emerald-700 to-teal-600 px-4 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/brands"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-emerald-100 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            All Brands
          </Link>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
              <Package size={32} />
            </div>

            <div>
              <p className="text-sm font-semibold text-emerald-100">
                MediHeal Pharmacy
              </p>

              <h1 className="mt-1 text-3xl font-bold sm:text-4xl">
                {brandName}
              </h1>
            </div>
          </div>

          <p className="mt-5 text-sm text-emerald-50">
            Explore {brandProducts.length}{" "}
            {brandProducts.length === 1 ? "product" : "products"} from{" "}
            {brandName}.
          </p>
        </div>
      </section>

      {/* Brand Products */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {brandName} Products
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {brandProducts.length} products available
            </p>
          </div>

          <Link
            href="/brands"
            className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
          >
            All Brands
            <ArrowRight size={16} />
          </Link>
        </div>

        {brandProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {brandProducts.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Product Image */}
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

                {/* Product Information */}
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

                  <div className="mt-3 border-t border-slate-100 pt-3">
                    <span
                      className={`text-xs font-semibold ${
                        product.stock > 0 ? "text-emerald-600" : "text-red-500"
                      }`}
                    >
                      {product.stock > 0 ? "In Stock" : "Out of Stock"}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
            <Package size={40} className="mx-auto text-slate-300" />

            <h3 className="mt-4 text-lg font-bold text-slate-800">
              No Products Found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              There are currently no products available for this brand.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
