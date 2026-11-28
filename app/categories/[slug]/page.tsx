import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

import {
  ArrowRight,
  Star,
  ShieldCheck,
  Sparkles,
  Package,
  Truck,
  HeartPulse,
  ShoppingBag,
  BadgeCheck,
  ChevronRight,
  Percent,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import { products } from "@/data/products";
import { categories } from "@/data/categories";

import WishlistButton from "@/components/products/WishlistButton";
export const instant = false;

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const TRUST_FEATURES = [
  {
    title: "100% Genuine",
    subtitle: "Verified & lab-checked",
    icon: ShieldCheck,
    iconWrap: "bg-sky-50 text-sky-700 ring-1 ring-sky-100",
  },
  {
    title: "Fast Delivery",
    subtitle: "Free above ₹499",
    icon: Truck,
    iconWrap: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100",
  },
  {
    title: "Best Savings",
    subtitle: "Daily pharmacy deals",
    icon: Percent,
    iconWrap: "bg-amber-50 text-amber-700 ring-1 ring-amber-100",
  },
  {
    title: "Easy Ordering",
    subtitle: "Seamless checkout",
    icon: ShoppingBag,
    iconWrap: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100",
  },
];

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;

  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter(
    (product) => product.category === category.name,
  );

  return (
    <main className="min-h-screen bg-[#f4f7fb] text-slate-900 selection:bg-teal-600 selection:text-white">
      {/* ================= BREADCRUMB ================= */}
      <div className="border-b border-slate-200/70 bg-white/90 backdrop-blur-md">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3.5 text-xs font-medium text-slate-500 sm:px-6 lg:px-8"
        >
          <Link href="/" className="transition-colors hover:text-teal-700">
            Home
          </Link>

          <ChevronRight size={14} className="text-slate-400" />

          <Link
            href="/categories"
            className="transition-colors hover:text-teal-700"
          >
            Categories
          </Link>

          <ChevronRight size={14} className="text-slate-400" />

          <span className="truncate font-semibold text-teal-800">
            {category.name}
          </span>
        </nav>
      </div>

      {/* ================= CATEGORY HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#062c5e] via-[#07528a] to-[#088b82]">
        {/* Subtle Ambient Glows & Pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-teal-300/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/4 h-80 w-80 rounded-full bg-sky-300/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:24px_24px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-emerald-200 backdrop-blur-md">
                <Sparkles size={14} className="text-emerald-300" />
                <span>Your Health, Our Priority</span>
              </div>

              <h1 className="mt-5 max-w-2xl text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
                Explore Our{" "}
                <span className="bg-gradient-to-r from-emerald-200 to-teal-100 bg-clip-text text-transparent">
                  {category.name}
                </span>{" "}
                Collection
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-sky-100/95 sm:text-base sm:leading-7">
                Discover pharmacist-trusted essentials and everyday healthcare
                products at transparent prices—delivered safely to your
                doorstep.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#products"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#063b6d] shadow-lg shadow-slate-950/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-50 active:translate-y-0"
                >
                  <span>Explore Products</span>
                  <ArrowRight size={16} />
                </a>

                <div className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3.5 text-xs font-semibold text-white backdrop-blur-md sm:text-sm">
                  <ShieldCheck
                    size={18}
                    className="shrink-0 text-emerald-300"
                  />
                  <span>Quality Assured</span>
                </div>
              </div>
            </div>

            {/* Right Visual Card (Desktop) */}
            <div className="hidden lg:flex lg:justify-end">
              <div className="relative flex h-72 w-72 items-center justify-center rounded-[2rem] border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
                <div className="flex h-44 w-44 items-center justify-center rounded-full bg-white shadow-inner ring-8 ring-white/20">
                  <HeartPulse
                    size={92}
                    strokeWidth={1.4}
                    className="text-teal-600"
                  />
                </div>

                {/* Floating Badge 1 */}
                <div className="absolute -bottom-4 -left-6 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <BadgeCheck size={22} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      Trusted Brands
                    </p>
                    <p className="text-[11px] font-medium text-slate-500">
                      Authentic stock
                    </p>
                  </div>
                </div>

                {/* Floating Badge 2 */}
                <div className="absolute -right-4 top-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400 text-slate-950 shadow-lg">
                  <Package size={22} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TRUST FEATURES ================= */}
      <section className="relative z-10 mx-auto -mt-7 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-md shadow-slate-900/5 sm:gap-4 sm:p-5 lg:grid-cols-4">
          {TRUST_FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-slate-50/80"
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconWrap}`}
                >
                  <Icon size={20} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-slate-900 sm:text-sm">
                    {item.title}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-slate-500 sm:text-xs">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= PRODUCTS SECTION ================= */}
      <section
        id="products"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
      >
        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-700">
              <span className="h-2 w-2 rounded-full bg-teal-500" />
              <span>Shop Collection</span>
            </div>

            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {category.name} <span className="text-teal-700">Products</span>
            </h2>

            <p className="mt-1.5 text-sm text-slate-600">
              Browse available healthcare essentials curated for everyday relief
              and care.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-2xs sm:self-auto">
            <Package size={18} className="text-teal-700" />
            <span className="text-sm font-extrabold tabular-nums text-slate-900">
              {categoryProducts.length}
            </span>
            <span className="text-xs font-medium text-slate-500">
              {categoryProducts.length === 1
                ? "Product Available"
                : "Products Available"}
            </span>
          </div>
        </div>

        {/* Product Grid */}
        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {categoryProducts.map((product) => {
              const discount =
                product.originalPrice > product.price
                  ? Math.round(
                      ((product.originalPrice - product.price) /
                        product.originalPrice) *
                        100,
                    )
                  : 0;

              const isInStock = product.stock > 0;

              return (
                <article
                  key={product.id}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/80 hover:shadow-xl hover:shadow-slate-900/8"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-b from-slate-50 via-slate-50/50 to-white">
                    {/* Top Left Discount */}
                    {discount > 0 && (
                      <span className="absolute left-2.5 top-2.5 z-10 rounded-lg bg-rose-600 px-2 py-1 text-[10px] font-bold tabular-nums tracking-wide text-white shadow-xs sm:left-3 sm:top-3 sm:px-2.5 sm:text-xs">
                        {discount}% OFF
                      </span>
                    )}

                    {/* Top Right Wishlist */}
                    <div className="absolute right-2.5 top-2.5 z-20 sm:right-3 sm:top-3">
                      <WishlistButton product={product} />
                    </div>

                    {/* Product Image */}
                    <Link
                      href={`/product/${product.slug}`}
                      className="relative block h-full w-full"
                    >
                      {product.images?.[0] ? (
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                          className="object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-105 sm:p-6"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Package size={42} className="text-slate-300" />
                        </div>
                      )}
                    </Link>

                    {/* Bottom Left Bestseller Tag */}
                    {product.bestseller && (
                      <span className="absolute bottom-2.5 left-2.5 z-10 inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2 py-1 text-[10px] font-semibold text-white shadow-xs sm:bottom-3 sm:left-3">
                        <Sparkles size={11} />
                        Bestseller
                      </span>
                    )}
                  </div>

                  {/* Product Body */}
                  <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                    <p className="truncate text-[10px] font-bold uppercase tracking-wider text-teal-700 sm:text-[11px]">
                      {product.brand}
                    </p>

                    <Link href={`/product/${product.slug}`} className="mt-1">
                      <h3 className="line-clamp-2 min-h-[2.5rem] text-xs font-bold leading-5 text-slate-900 transition-colors group-hover:text-teal-700 sm:min-h-[3rem] sm:text-sm sm:leading-6">
                        {product.name}
                      </h3>
                    </Link>

                    {/* Rating & Reviews */}
                    <div className="mt-2 flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-emerald-800 ring-1 ring-emerald-200/70">
                        <Star
                          size={11}
                          fill="currentColor"
                          className="text-emerald-600"
                        />
                        {product.rating}
                      </span>
                      <span className="truncate text-[11px] tabular-nums text-slate-500">
                        ({product.reviews})
                      </span>
                    </div>

                    {/* Pricing */}
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-base font-extrabold tabular-nums text-slate-900 sm:text-lg">
                        ₹{product.price}
                      </span>

                      {product.originalPrice > product.price && (
                        <span className="text-xs font-medium tabular-nums text-slate-400 line-through">
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>

                    {/* Stock Indicator */}
                    <div className="mt-2.5">
                      {isInStock ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                          <CheckCircle2
                            size={13}
                            className="text-emerald-600"
                          />
                          In Stock
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600">
                          <XCircle size={13} className="text-rose-500" />
                          Out of Stock
                        </span>
                      )}
                    </div>

                    {/* Action CTA */}
                    <div className="mt-auto pt-4">
                      {isInStock ? (
                        <Link
                          href={`/product/${product.slug}`}
                          className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#07528a] px-3 py-2.5 text-xs font-bold text-white shadow-xs transition-all duration-200 hover:bg-[#063f6b] hover:shadow-md sm:text-sm"
                        >
                          <span>View Details</span>
                          <ArrowRight
                            size={15}
                            className="transition-transform duration-200 group-hover:translate-x-0.5"
                          />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="flex w-full cursor-not-allowed items-center justify-center rounded-xl bg-slate-100 px-3 py-2.5 text-xs font-bold text-slate-400 sm:text-sm"
                        >
                          Currently Unavailable
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-2xs sm:py-20">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
              <Package size={32} />
            </div>

            <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
              No Products in {category.name} Yet
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500">
              Hum is category ke products update kar rahe hain. Tab tak aap
              baaki categories ya medicines explore kar sakte hain.
            </p>

            <Link
              href="/categories"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#07528a] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#063f6b]"
            >
              <span>Browse All Categories</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </section>

      {/* ================= BOTTOM BANNER ================= */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#062c5e] via-[#07528a] to-[#088b82] px-6 py-8 shadow-lg sm:px-10 sm:py-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-emerald-300/15 blur-2xl"
          />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                <HeartPulse size={16} />
                <span>MediHeal Pharmacy</span>
              </div>

              <h3 className="mt-2 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                Your Health Deserves the Best Care
              </h3>

              <p className="mt-1.5 text-sm text-sky-100/90">
                Everyday wellness, first aid, and trusted healthcare essentials
                in one place.
              </p>
            </div>

            <Link
              href="/"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#063b6d] shadow-md transition hover:-translate-y-0.5 hover:bg-emerald-50"
            >
              <span>Shop Now</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
