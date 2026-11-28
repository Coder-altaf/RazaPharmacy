import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import {
  Pill,
  Sparkles,
  Activity,
  Stethoscope,
  Baby,
  HeartPulse,
  Package,
  ArrowRight,
  Layers,
} from "lucide-react";

import { products } from "@/data/products";

interface CategoryItem {
  id: string;
  name: string;
  href: string;
  icon: LucideIcon;
  iconBoxClass: string;
  glowClass: string;
  count: number;
  delayMs: number;
}

interface CategorySectionProps {
  showAll?: boolean;
}

const categoryIcons: Record<string, LucideIcon> = {
  medicines: Pill,
  "personal care": Sparkles,
  "diabetic care": Activity,
  "medical equipment": Stethoscope,
  "baby care": Baby,
  healthcare: HeartPulse,
};

const categoryStyles: Record<
  string,
  { iconBoxClass: string; glowClass: string }
> = {
  medicines: {
    iconBoxClass: "bg-[#E8F6F2] border-[#0A9A73]/20 text-[#0A9A73]",
    glowClass: "from-[#0A9A73]/12 to-transparent",
  },
  "personal care": {
    iconBoxClass: "bg-pink-50 border-pink-200/70 text-pink-600",
    glowClass: "from-pink-400/12 to-transparent",
  },
  "diabetic care": {
    iconBoxClass: "bg-purple-50 border-purple-200/70 text-purple-600",
    glowClass: "from-purple-400/12 to-transparent",
  },
  "medical equipment": {
    iconBoxClass: "bg-[#EAF7F3] border-[#064E42]/20 text-[#064E42]",
    glowClass: "from-[#064E42]/12 to-transparent",
  },
  "baby care": {
    iconBoxClass: "bg-amber-50 border-amber-200/70 text-amber-600",
    glowClass: "from-amber-400/12 to-transparent",
  },
  healthcare: {
    iconBoxClass: "bg-teal-50 border-teal-200/70 text-teal-700",
    glowClass: "from-teal-500/12 to-transparent",
  },
};

function createSlug(category: string) {
  return category
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function CategorySection({
  showAll = false,
}: CategorySectionProps) {
  const categories: CategoryItem[] = Array.from(
    new Map(
      products.map((product) => [
        product.category.toLowerCase().trim(),
        product.category.trim(),
      ]),
    ).values(),
  ).map((category, index) => {
    const normalizedCategory = category.toLowerCase();

    const count = products.filter(
      (product) => product.category.toLowerCase().trim() === normalizedCategory,
    ).length;

    const style = categoryStyles[normalizedCategory] || {
      iconBoxClass: "bg-[#F8F9FA] border-[#E5ECEE] text-[#064E42]",
      glowClass: "from-[#0A9A73]/10 to-transparent",
    };

    return {
      id: createSlug(category),
      name: category,
      href: `/categories/${createSlug(category)}`,
      icon: categoryIcons[normalizedCategory] || Package,
      iconBoxClass: style.iconBoxClass,
      glowClass: style.glowClass,
      count,
      delayMs: Math.min(index * 75, 350),
    };
  });

  // Homepage par maximum 5 categories
  const visibleCategories = showAll ? categories : categories.slice(0, 5);

  return (
    <section
      aria-labelledby="shop-by-category-heading"
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <style>{`
        @keyframes categoryCardEnter {
          0% {
            opacity: 0;
            transform: translateY(16px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes categoryShimmer {
          0% {
            transform: translateX(-130%) skewX(-18deg);
          }
          100% {
            transform: translateX(240%) skewX(-18deg);
          }
        }

        .animate-category-card {
          animation: categoryCardEnter 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .group:hover .animate-category-shimmer {
          animation: categoryShimmer 0.85s ease-out;
        }
      `}</style>

      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0A9A73]/20 bg-[#EAF7F3] px-3 py-1 text-[11px] font-bold tracking-wider text-[#064E42] uppercase">
            <Layers className="h-3.5 w-3.5 text-[#0A9A73]" />
            <span>Explore Departments</span>
          </div>

          <h2
            id="shop-by-category-heading"
            className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#071C1F] sm:text-3xl"
          >
            Shop by Category
          </h2>

          <p className="mt-1 text-sm text-[#5C727D]">
            Browse genuine medicines, daily wellness essentials, and clinical
            care products.
          </p>
        </div>

        {!showAll && categories.length > 5 && (
          <Link
            href="/categories"
            className="group/all inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#E5ECEE] bg-white px-4 py-2 text-xs font-bold text-[#071C1F] shadow-sm transition-all hover:border-[#0A9A73] hover:bg-[#EAF7F3]/60 hover:text-[#0A9A73]"
          >
            <span>View All Categories</span>
            <ArrowRight
              size={14}
              className="transition-transform group-hover/all:translate-x-1"
            />
          </Link>
        )}
      </div>

      {/* Categories */}
      {visibleCategories.length > 0 ? (
        showAll ? (
          // All Categories Page: Responsive Grid
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {visibleCategories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        ) : (
          // Homepage: Only One Horizontal Row
          <div className="overflow-x-auto pb-4">
            <div className="flex min-w-0 gap-4">
              {visibleCategories.map((category) => (
                <div
                  key={category.id}
                  className="w-[165px] shrink-0 sm:w-[190px]"
                >
                  <CategoryCard category={category} />
                </div>
              ))}
            </div>
          </div>
        )
      ) : (
        <div className="rounded-3xl border border-dashed border-[#E5ECEE] bg-[#F8F9FA]/60 px-5 py-14 text-center">
          <Package size={36} className="mx-auto text-[#5C727D]" />

          <p className="mt-3 text-base font-bold text-[#071C1F]">
            No categories available
          </p>

          <p className="mt-1 text-sm text-[#5C727D]">
            Categories will appear automatically when products are added.
          </p>
        </div>
      )}
    </section>
  );
}

function CategoryCard({ category }: { category: CategoryItem }) {
  const {
    id,
    name,
    href,
    icon: Icon,
    iconBoxClass,
    glowClass,
    count,
    delayMs,
  } = category;

  return (
    <Link
      key={id}
      href={href}
      style={{ animationDelay: `${delayMs}ms` }}
      aria-label={`Explore ${name}, ${count} products`}
      className="animate-category-card group relative flex min-h-[220px] flex-col items-center justify-between overflow-hidden rounded-3xl border border-[#E5ECEE] bg-white p-5 text-center shadow-[0_6px_24px_-12px_rgba(7,28,31,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0A9A73]/45 hover:shadow-[0_20px_40px_-14px_rgba(6,78,66,0.16)] focus-visible:ring-2 focus-visible:ring-[#0A9A73] focus-visible:outline-none"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-gradient-to-br ${glowClass} blur-xl transition-transform duration-500 group-hover:scale-125`}
      />

      <div
        aria-hidden="true"
        className="animate-category-shimmer pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative z-20 flex flex-col items-center">
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl border ${iconBoxClass} shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3`}
        >
          <Icon size={28} strokeWidth={2.1} aria-hidden="true" />
        </div>

        <h3 className="mt-4 text-sm font-extrabold tracking-tight text-[#071C1F] transition-colors group-hover:text-[#064E42] sm:text-base">
          {name}
        </h3>

        <span className="mt-2 inline-flex items-center rounded-full border border-[#E5ECEE] bg-[#F8F9FA] px-2.5 py-0.5 text-[11px] font-bold text-[#5C727D] transition-colors group-hover:border-[#0A9A73]/25 group-hover:bg-[#EAF7F3] group-hover:text-[#064E42]">
          {count} {count === 1 ? "Product" : "Products"}
        </span>
      </div>

      <div className="relative z-20 mt-4 inline-flex items-center gap-1 text-[11px] font-bold text-[#0A9A73]">
        <span>Explore</span>
        <ArrowRight
          size={12}
          className="transition-transform group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}
