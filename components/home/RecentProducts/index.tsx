"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";

interface RecentProduct {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  image: string;
  icon: string;
  href: string;
  delayMs: number;
}

const recentProducts: RecentProduct[] = [
  {
    id: "digital-thermometer",
    slug: "digital-thermometer",
    name: "Digital Thermometer",
    category: "Diagnostics",
    price: 199,
    image: "/images/products/digital-thermometer.jpg",
    icon: "🌡️",
    href: "/product/digital-thermometer",
    delayMs: 0,
  },
  {
    id: "diabetes-care-kit",
    slug: "diabetes-care-kit",
    name: "Diabetes Care Kit",
    category: "Home Care",
    price: 499,
    image: "/images/products/diabetes-care-kit.jpg",
    icon: "🧰",
    href: "/product/diabetes-care-kit",
    delayMs: 90,
  },
  {
    id: "first-aid-kit",
    slug: "first-aid-kit",
    name: "First Aid Box",
    category: "Emergency Care",
    price: 299,
    image: "/images/products/first-aid-kit.jpg",
    icon: "🩹",
    href: "/product/first-aid-kit",
    delayMs: 180,
  },
];

export default function RecentProducts() {
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  return (
    <section
      aria-labelledby="recent-products-heading"
      className="mx-auto w-full max-w-7xl px-3 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      <style>{`
        @keyframes recentCardEnter {
          0% {
            opacity: 0;
            transform: translateY(16px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes recentFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @keyframes recentShimmer {
          0% {
            transform: translateX(-130%) skewX(-18deg);
          }
          100% {
            transform: translateX(240%) skewX(-18deg);
          }
        }

        .animate-recent-card {
          animation: recentCardEnter 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .animate-recent-float {
          animation: recentFloat 3.6s ease-in-out infinite;
        }

        .group:hover .animate-recent-shimmer {
          animation: recentShimmer 0.85s ease-out;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-recent-card,
          .animate-recent-float {
            animation: none;
          }
        }
      `}</style>

      {/* Section Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#0A9A73]/20 bg-[#EAF7F3] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#064E42] sm:gap-2 sm:px-3 sm:text-[11px]">
            <Sparkles
              className="h-3 w-3 text-[#0A9A73] sm:h-3.5 sm:w-3.5"
              aria-hidden="true"
            />
            <span>Fresh Pharmacy Arrivals</span>
          </div>

          <h2
            id="recent-products-heading"
            className="mt-2 text-xl font-extrabold tracking-tight text-[#071C1F] sm:mt-2.5 sm:text-3xl"
          >
            Recently Added Products
          </h2>
        </div>

        <Link
          href="/medicines"
          className="group/all inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#E5ECEE] bg-white px-3.5 py-2 text-[11px] font-bold text-[#071C1F] shadow-2xs transition-all duration-200 hover:border-[#0A9A73] hover:bg-[#EAF7F3]/60 hover:text-[#0A9A73] sm:px-4 sm:text-xs"
        >
          <span>Explore All</span>
          <ArrowRight
            size={14}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover/all:translate-x-1"
          />
        </Link>
      </div>

      {/* Cards Grid */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-7 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {recentProducts.map((product) => {
          const showImage = Boolean(product.image) && !imgFailed[product.id];

          return (
            <article
              key={product.id}
              style={{ animationDelay: `${product.delayMs}ms` }}
              className="animate-recent-card group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#E5ECEE] bg-white p-2.5 shadow-[0_6px_24px_-12px_rgba(7,28,31,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0A9A73]/45 hover:shadow-[0_20px_40px_-14px_rgba(6,78,66,0.16)] sm:rounded-3xl sm:p-4 lg:p-5"
            >
              <div className="min-w-0">
                {/* Product Image */}
                <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#F4FAF8] to-[#EBF6F2] p-2 sm:h-44 sm:rounded-2xl sm:p-4">
                  <div
                    aria-hidden="true"
                    className="animate-recent-shimmer pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-20 w-20 rounded-full bg-[#0A9A73]/12 blur-xl transition-all duration-500 group-hover:scale-125 group-hover:bg-[#0A9A73]/20 sm:h-28 sm:w-28"
                  />

                  <Link
                    href={product.href}
                    className="relative z-10 flex h-full w-full items-center justify-center"
                  >
                    {showImage ? (
                      <div className="relative h-24 w-24 sm:h-32 sm:w-32">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 96px, (max-width: 1024px) 128px, 160px"
                          onError={() =>
                            setImgFailed((prev) => ({
                              ...prev,
                              [product.id]: true,
                            }))
                          }
                          className="object-contain drop-shadow-xs transition-transform duration-300 ease-out group-hover:scale-110"
                        />
                      </div>
                    ) : (
                      <div
                        style={{ animationDelay: `${product.delayMs * 2}ms` }}
                        className="animate-recent-float"
                      >
                        <span
                          role="img"
                          aria-label={product.name}
                          className="block text-5xl drop-shadow-xs transition-transform duration-300 ease-out group-hover:scale-110 sm:text-6xl"
                        >
                          {product.icon}
                        </span>
                      </div>
                    )}
                  </Link>

                  {/* New Badge */}
                  <span className="absolute left-1.5 top-1.5 z-20 rounded-full bg-[#D9F52A] px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-wide text-[#064E42] shadow-2xs sm:left-3 sm:top-3 sm:px-2.5 sm:text-[10px] sm:tracking-wider">
                    New Arrival
                  </span>
                </div>

                {/* Category */}
                <p className="mt-3 truncate text-[9px] font-bold uppercase tracking-wider text-[#0A9A73] sm:mt-4 sm:text-[11px]">
                  {product.category}
                </p>

                {/* Product Name */}
                <Link href={product.href} className="mt-1 block min-w-0">
                  <h3 className="line-clamp-2 min-h-9 text-sm font-extrabold leading-5 tracking-tight text-[#071C1F] transition-colors duration-200 group-hover:text-[#064E42] sm:min-h-0 sm:text-lg sm:leading-normal">
                    {product.name}
                  </h3>
                </Link>

                {/* Price */}
                <div className="mt-2 flex flex-wrap items-center justify-between gap-1 border-t border-dashed border-[#E5ECEE] pt-2.5 sm:mt-2.5 sm:pt-3">
                  <span className="text-base font-extrabold tracking-tight text-[#071C1F] sm:text-xl">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>

                  <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-[#5C727D] sm:text-[11px]">
                    <ShieldCheck
                      className="h-3 w-3 text-[#0A9A73] sm:h-3.5 sm:w-3.5"
                      aria-hidden="true"
                    />
                    <span>Verified</span>
                  </span>
                </div>
              </div>

              {/* Action Link */}
              <Link
                href={product.href}
                className="group/link mt-3 inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-full bg-[#064E42] px-2 py-2 text-[10px] font-bold text-white shadow-xs transition-all duration-200 hover:bg-[#0A9A73] active:scale-[0.98] sm:mt-5 sm:min-h-10 sm:gap-2 sm:py-2.5 sm:text-xs"
              >
                <span>View Product</span>
                <ArrowRight
                  size={13}
                  aria-hidden="true"
                  className="shrink-0 text-[#D9F52A] transition-transform duration-200 group-hover/link:translate-x-1 group-hover/link:text-white"
                />
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
