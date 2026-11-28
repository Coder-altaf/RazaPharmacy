"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Package } from "lucide-react";

export interface Category {
  id: number | string;
  name: string;
  slug: string;
  image: string;
  description?: string;
  productCount?: number;
}

interface CategoryCardProps {
  category: Category;
  index?: number;
}

export default function CategoryCard({
  category,
  index = 0,
}: CategoryCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      href={`/categories/${category.slug}`}
      style={{ animationDelay: `${Math.min(index * 65, 390)}ms` }}
      className="animate-cat-card group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#E5ECEE] bg-white p-3.5 shadow-[0_6px_24px_-12px_rgba(7,28,31,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0A9A73]/45 hover:shadow-[0_20px_40px_-14px_rgba(6,78,66,0.16)] focus-visible:ring-2 focus-visible:ring-[#0A9A73] focus-visible:outline-none sm:p-4"
    >
      {/* Soft Glow & Shimmer Sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#0A9A73]/10 blur-xl transition-transform duration-500 group-hover:scale-125"
      />
      <div
        aria-hidden="true"
        className="animate-cat-shimmer pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div>
        {/* Image Frame */}
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-b from-[#F4FAF8] to-[#EBF6F2] p-4">
          {!imgError && category.image ? (
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 240px"
              onError={() => setImgError(true)}
              className="object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-xl bg-[#EAF7F3] text-[#0A9A73]">
              <Package className="h-10 w-10" strokeWidth={1.8} />
            </div>
          )}

          {/* Optional Item Count Pill */}
          {typeof category.productCount === "number" && (
            <span className="absolute bottom-2.5 left-2.5 z-20 rounded-full border border-[#E5ECEE]/90 bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[#064E42] shadow-2xs backdrop-blur-xs">
              {category.productCount}{" "}
              {category.productCount === 1 ? "Item" : "Items"}
            </span>
          )}

          {/* Top-Right Action Badge */}
          <span
            aria-hidden="true"
            className="absolute top-2.5 right-2.5 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-[#E5ECEE]/90 bg-white/95 text-[#064E42] shadow-xs transition-all duration-300 group-hover:scale-105 group-hover:border-[#0A9A73] group-hover:bg-[#0A9A73] group-hover:text-white"
          >
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>

        {/* Category Text Details */}
        <div className="mt-3.5 px-1 text-center">
          <h3 className="line-clamp-1 text-sm font-extrabold tracking-tight text-[#071C1F] transition-colors duration-200 group-hover:text-[#0A9A73] sm:text-[15px]">
            {category.name}
          </h3>

          {category.description && (
            <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#5C727D] sm:text-xs">
              {category.description}
            </p>
          )}
        </div>
      </div>

      {/* Subtle Bottom Accent Bar */}
      <div className="mt-3.5 flex items-center justify-center border-t border-dashed border-[#E5ECEE] pt-2.5">
        <span className="text-[11px] font-bold tracking-wide text-[#0A9A73] transition-colors group-hover:text-[#064E42]">
          Browse Category →
        </span>
      </div>
    </Link>
  );
}
