import Link from "next/link";
import {
  ArrowRight,
  HeartPulse,
  Pill,
  Stethoscope,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

interface FeaturedItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  badgeText: string;
  badgeBg: string;
  iconColor: string;
  accentGlow: string;
  Icon: LucideIcon;
  delayMs: number;
}

const featuredItems: FeaturedItem[] = [
  {
    id: "healthcare-essentials",
    title: "Healthcare Essentials",
    subtitle: "First Aid & Immunity",
    description:
      "Everyday first-aid, immunity boosters, antiseptics, and trusted pharmacy staples.",
    href: "/categories/healthcare",
    badgeText: "240+ Items",
    badgeBg: "bg-[#E8F6F2] border-[#0A9A73]/20",
    iconColor: "text-[#0A9A73]",
    accentGlow: "from-[#0A9A73]/12 to-transparent",
    Icon: HeartPulse,
    delayMs: 0,
  },
  {
    id: "daily-wellness",
    title: "Daily Wellness",
    subtitle: "Vitamins & Nutrition",
    description:
      "High-potency vitamins, minerals, and daily nutrition formulated for active living.",
    href: "/categories/personal-care",
    badgeText: "180+ Items",
    badgeBg: "bg-[#FFF6E8] border-amber-300/40",
    iconColor: "text-[#C26D1F]",
    accentGlow: "from-amber-400/12 to-transparent",
    Icon: Pill,
    delayMs: 100,
  },
  {
    id: "medical-equipment",
    title: "Medical Equipment",
    subtitle: "Diagnostics & Home Care",
    description:
      "Clinically verified BP monitors, oximeters, thermometers, and home health devices.",
    href: "/categories/medical-devices",
    badgeText: "95+ Devices",
    badgeBg: "bg-[#EEF4FF] border-blue-300/40",
    iconColor: "text-[#1D5FD6]",
    accentGlow: "from-blue-500/12 to-transparent",
    Icon: Stethoscope,
    delayMs: 200,
  },
];

export default function FeaturedProducts() {
  return (
    <section
      aria-labelledby="featured-products-heading"
      className="mx-auto w-full max-w-7xl px-3 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      <style>{`
        @keyframes featuredCardEnter {
          0% {
            opacity: 0;
            transform: translateY(16px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes featuredShimmer {
          0% {
            transform: translateX(-130%) skewX(-18deg);
          }
          100% {
            transform: translateX(240%) skewX(-18deg);
          }
        }

        .animate-featured-card {
          animation: featuredCardEnter 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .group:hover .animate-featured-shimmer {
          animation: featuredShimmer 0.85s ease-out;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-featured-card {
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
            <span>Curated Care Collections</span>
          </div>

          <h2
            id="featured-products-heading"
            className="mt-2 text-xl font-extrabold tracking-tight text-[#071C1F] sm:mt-2.5 sm:text-3xl"
          >
            Featured Products
          </h2>
        </div>

        <Link
          href="/medicines"
          className="group/all inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#E5ECEE] bg-white px-3.5 py-2 text-[11px] font-bold text-[#071C1F] shadow-2xs transition-all duration-200 hover:border-[#0A9A73] hover:bg-[#EAF7F3]/60 hover:text-[#0A9A73] sm:px-4 sm:text-xs"
        >
          <span>View All Medicines</span>
          <ArrowRight
            size={14}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover/all:translate-x-1"
          />
        </Link>
      </div>

      {/* Featured Cards Grid */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {featuredItems.map(
          ({
            id,
            title,
            subtitle,
            description,
            href,
            badgeText,
            badgeBg,
            iconColor,
            accentGlow,
            Icon,
            delayMs,
          }) => (
            <article
              key={id}
              style={{ animationDelay: `${delayMs}ms` }}
              className="animate-featured-card group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#E5ECEE] bg-white p-3 shadow-[0_6px_24px_-12px_rgba(7,28,31,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0A9A73]/45 hover:shadow-[0_20px_40px_-14px_rgba(6,78,66,0.16)] sm:rounded-3xl sm:p-5 lg:p-6"
            >
              {/* Soft Corner Glow */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${accentGlow} blur-2xl transition-transform duration-500 group-hover:scale-125 sm:-right-12 sm:-top-12 sm:h-40 sm:w-40`}
              />

              {/* Shimmer */}
              <div
                aria-hidden="true"
                className="animate-featured-shimmer pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="relative z-20 min-w-0">
                {/* Icon & Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${badgeBg} ${iconColor} shadow-2xs transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 sm:h-14 sm:w-14 sm:rounded-2xl`}
                  >
                    <Icon
                      size={20}
                      strokeWidth={2.1}
                      aria-hidden="true"
                      className="sm:h-[25px] sm:w-[25px]"
                    />
                  </div>

                  <span className="max-w-[90px] truncate rounded-full border border-[#E5ECEE] bg-[#F8F9FA] px-2 py-1 text-[8px] font-bold text-[#064E42] transition-colors duration-200 group-hover:border-[#0A9A73]/30 group-hover:bg-[#EAF7F3] sm:max-w-none sm:px-3 sm:text-[11px]">
                    {badgeText}
                  </span>
                </div>

                {/* Subtitle */}
                <p className="mt-3 text-[9px] font-bold uppercase tracking-wide text-[#0A9A73] sm:mt-5 sm:text-[11px] sm:tracking-wider">
                  {subtitle}
                </p>

                {/* Title */}
                <h3 className="mt-1 text-sm font-extrabold leading-5 tracking-tight text-[#071C1F] transition-colors duration-200 group-hover:text-[#064E42] sm:text-xl sm:leading-normal">
                  {title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-[11px] leading-5 text-[#5C727D] sm:mt-2.5 sm:text-sm sm:leading-relaxed">
                  {description}
                </p>
              </div>

              {/* Bottom Action Bar */}
              <div className="relative z-20 mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#E5ECEE] pt-3 sm:mt-6 sm:pt-4">
                <Link
                  href={href}
                  className="group/link inline-flex min-h-8 items-center justify-center gap-1 rounded-full bg-[#F8F9FA] px-2.5 py-1.5 text-[9px] font-bold text-[#071C1F] transition-all duration-200 hover:bg-[#064E42] hover:text-white sm:min-h-9 sm:gap-2 sm:px-4 sm:py-2 sm:text-xs"
                >
                  <span>Explore Collection</span>
                  <ArrowRight
                    size={12}
                    aria-hidden="true"
                    className="shrink-0 text-[#0A9A73] transition-transform duration-200 group-hover/link:translate-x-1 group-hover/link:text-[#D9F52A] sm:h-3.5 sm:w-3.5"
                  />
                </Link>

                <span className="text-[9px] font-semibold text-[#5C727D] sm:text-[11px]">
                  Verified
                </span>
              </div>
            </article>
          ),
        )}
      </div>
    </section>
  );
}
