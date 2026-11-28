import Link from "next/link";
import {
  ArrowRight,
  Activity,
  HeartPulse,
  Stethoscope,
  ShieldCheck,
  Baby,
  Sparkles,
  Package,
  Layers,
} from "lucide-react";

import { products } from "@/data/products";
import { categories } from "@/data/categories";

const categoryIcons: Record<string, React.ElementType> = {
  "medical equipment": Stethoscope,
  "personal care": Sparkles,
  healthcare: HeartPulse,
  "health & wellness": HeartPulse,
  medicines: Package,
  "diabetic care": Activity,
  "baby care": Baby,
  "first aid": ShieldCheck,
};

const categoryStyles: Record<string, { iconBox: string; glow: string }> = {
  "medical equipment": {
    iconBox: "bg-[#EAF7F3] border-[#064E42]/20 text-[#064E42]",
    glow: "from-[#064E42]/12 to-transparent",
  },
  "personal care": {
    iconBox: "bg-pink-50/90 border-pink-200/70 text-pink-600",
    glow: "from-pink-400/12 to-transparent",
  },
  // healthcare: {
  //   iconBox: "bg-[#E8F6F2] border-[#0A9A73]/25 text-[#0A9A73]",
  //   glow: "from-[#0A9A73]/14 to-transparent",
  // },
  "health & wellness": {
    iconBox: "bg-[#E8F6F2] border-[#0A9A73]/25 text-[#0A9A73]",
    glow: "from-[#0A9A73]/14 to-transparent",
  },
  medicines: {
    iconBox: "bg-violet-50/90 border-violet-200/70 text-violet-600",
    glow: "from-violet-400/12 to-transparent",
  },
  "diabetic care": {
    iconBox: "bg-orange-50/90 border-orange-200/70 text-orange-600",
    glow: "from-orange-400/12 to-transparent",
  },
  "baby care": {
    iconBox: "bg-amber-50/90 border-amber-200/70 text-amber-600",
    glow: "from-amber-400/12 to-transparent",
  },
  "first aid": {
    iconBox: "bg-red-50 border-red-200 text-red-600",
    glow: "from-red-400/12 to-transparent",
  },
};

export default function CategoriesPage() {
  return (
    <main className="min-h-screen bg-[#F8FAF9]">
      <style>{`
        @keyframes catPageFadeUp {
          0% {
            opacity: 0;
            transform: translateY(16px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes catShimmerSweep {
          0% {
            transform: translateX(-130%) skewX(-18deg);
          }
          100% {
            transform: translateX(240%) skewX(-18deg);
          }
        }

        .animate-cat-card {
          animation: catPageFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .group:hover .animate-cat-shimmer {
          animation: catShimmerSweep 0.85s ease-out;
        }
      `}</style>

      {/* Hero Header */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#064E42] via-[#075E50] to-[#0A9A73] px-6 py-10 text-white shadow-[0_18px_45px_-16px_rgba(6,78,66,0.4)] sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-[#D9F52A]/15 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-[#159C79]/30 blur-3xl"
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-white uppercase backdrop-blur-xs">
                <ShieldCheck className="h-3.5 w-3.5 text-[#D9F52A]" />
                <span>MediHeal Pharmacy • Verified Catalog</span>
              </span>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px]">
                Shop by <span className="text-[#E9FF66]">Categories</span>
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                Explore genuine healthcare products, medical equipment, daily
                wellness, and personal care essentials in one trusted place.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-xs">
                <p className="text-[10px] font-bold tracking-wider text-white/70 uppercase">
                  Categories
                </p>
                <p className="text-lg font-extrabold text-[#D9F52A]">
                  {categories.length}
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-xs">
                <p className="text-[10px] font-bold tracking-wider text-white/70 uppercase">
                  Total Products
                </p>
                <p className="text-lg font-extrabold text-white">
                  {products.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#0A9A73] uppercase">
              <Layers className="h-3.5 w-3.5" />
              <span>All Departments</span>
            </div>

            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#071C1F]">
              Browse Care Categories
            </h2>
          </div>

          <p className="text-xs font-semibold text-[#5C727D] sm:text-sm">
            {categories.length}{" "}
            {categories.length === 1 ? "category" : "categories"} available
          </p>
        </div>

        {categories.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
            {categories.map((category, index) => {
              const normalizedCategory = category.name.toLowerCase().trim();

              const Icon = categoryIcons[normalizedCategory] || Package;

              const style = categoryStyles[normalizedCategory] || {
                iconBox: "bg-[#F8F9FA] border-[#E5ECEE] text-[#064E42]",
                glow: "from-[#0A9A73]/10 to-transparent",
              };

              const count = products.filter(
                (product) =>
                  product.category.toLowerCase().trim() === normalizedCategory,
              ).length;

              return (
                <Link
                  key={category.id}
                  href={`/categories/${category.slug}`}
                  style={{
                    animationDelay: `${Math.min(index * 70, 350)}ms`,
                  }}
                  className="animate-cat-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5ECEE] bg-white p-5 shadow-[0_6px_24px_-12px_rgba(7,28,31,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0A9A73]/45 hover:shadow-[0_20px_40px_-14px_rgba(6,78,66,0.16)] sm:p-6"
                >
                  {/* Glow */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-gradient-to-br ${style.glow} blur-xl transition-transform duration-500 group-hover:scale-125`}
                  />

                  {/* Shimmer */}
                  <div
                    aria-hidden="true"
                    className="animate-cat-shimmer pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="relative z-20">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${style.iconBox} shadow-2xs transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3`}
                      >
                        <Icon size={26} strokeWidth={2.1} />
                      </div>

                      <span className="rounded-full border border-[#E5ECEE] bg-[#F8F9FA] px-2.5 py-1 text-[11px] font-bold text-[#064E42] transition-colors duration-200 group-hover:border-[#0A9A73]/30 group-hover:bg-[#EAF7F3]">
                        {count} {count === 1 ? "Item" : "Items"}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-extrabold tracking-tight text-[#071C1F] transition-colors duration-200 group-hover:text-[#064E42]">
                      {category.name}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-[#5C727D] sm:text-sm">
                      {category.description}
                    </p>
                  </div>

                  <div className="relative z-20 mt-6 flex items-center justify-between border-t border-dashed border-[#E5ECEE] pt-4">
                    <span className="text-xs font-bold text-[#0A9A73] transition-colors group-hover:text-[#064E42]">
                      Explore Products
                    </span>

                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F8F9FA] text-[#064E42] transition-all duration-200 group-hover:bg-[#0A9A73] group-hover:text-white">
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-[#E5ECEE] bg-white px-5 py-16 text-center">
            <Package size={40} className="mx-auto text-[#5C727D]" />

            <h3 className="mt-4 text-lg font-bold text-[#071C1F]">
              No categories available
            </h3>

            <p className="mt-2 text-sm text-[#5C727D]">
              Categories will appear here when added.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
