"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Heart,
  ShoppingBag,
  Sparkles,
  Clock,
  Star,
  Check,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { products, type Product } from "@/data/products";

interface DealConfig {
  id: string;
  slug: string;
  name: string;
  category: string;
  packInfo: string;
  rating: number;
  price: number;
  oldPrice: number;
  image: string;
  icon: string;
}

const dealConfigs: DealConfig[] = [
  {
    id: "vit-c",
    slug: "vitamin-c-tablets",
    name: "Vitamin C 1000mg + Zinc Tablets",
    category: "Health Supplements",
    packInfo: "60 Effervescent Tabs",
    rating: 4.9,
    price: 249,
    oldPrice: 299,
    image: "/images/products/vitamin-c-tablets.jpg",
    icon: "💊",
  },
  {
    id: "thermometer",
    slug: "digital-thermometer",
    name: "Clinical Non-Contact Thermometer",
    category: "Medical Equipment",
    packInfo: "1-Sec IR Sensor • LCD",
    rating: 4.8,
    price: 199,
    oldPrice: 249,
    image: "/images/products/digital-thermometer.jpg",
    icon: "🌡️",
  },
  {
    id: "sanitizer",
    slug: "hand-sanitizer",
    name: "WHO-Grade Antiseptic Hand Rub",
    category: "Personal Care",
    packInfo: "500 ml Pump Bottle",
    rating: 4.7,
    price: 99,
    oldPrice: 129,
    image: "/images/products/hand-sanitizer.jpg",
    icon: "🧴",
  },
  {
    id: "bp-monitor",
    slug: "digital-bp-monitor",
    name: "Smart Arm Blood Pressure Monitor",
    category: "Medical Equipment",
    packInfo: "99 Memory • Cuff Included",
    rating: 4.9,
    price: 899,
    oldPrice: 1099,
    image: "/images/products/digital-bp-monitor.jpg",
    icon: "🩺",
  },
];

// Match deal configuration with actual Product data.
const deals = dealConfigs
  .map((deal) => {
    const product = products.find((item) => item.slug === deal.slug);

    if (!product) return null;

    return {
      ...deal,
      product,
    };
  })
  .filter((deal): deal is DealConfig & { product: Product } => deal !== null);

function getDiscountPercent(price: number, oldPrice: number) {
  if (!oldPrice || oldPrice <= price) return 0;

  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

function formatTwoDigits(num: number) {
  return String(Math.max(0, num)).padStart(2, "0");
}

export default function TodaysBestDeals() {
  const { addToCart } = useCart();

  const {
    toggleWishlist,
    isInWishlist,
    isLoaded: wishlistLoaded,
  } = useWishlist();

  const [justAdded, setJustAdded] = useState<Record<number, boolean>>({});
  const [imgFailed, setImgFailed] = useState<Record<number, boolean>>({});
  const [heartPulse, setHeartPulse] = useState<Record<number, boolean>>({});

  const [secondsLeft, setSecondsLeft] = useState(2 * 3600 + 45 * 60 + 18);

  // Countdown
  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 3 * 3600));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  // Wishlist: Add only, never remove
  const handleWishlist = (product: Product) => {
    if (!wishlistLoaded) return;

    const alreadySaved = isInWishlist(product.id);

    // If product already exists, don't remove it.
    if (alreadySaved) {
      toast("Already exists in your wishlist", {
        icon: "❤️",
      });

      return;
    }

    // Add product only
    toggleWishlist(product);

    toast.success("Added to wishlist successfully!");

    setHeartPulse((prev) => ({
      ...prev,
      [product.id]: true,
    }));

    window.setTimeout(() => {
      setHeartPulse((prev) => ({
        ...prev,
        [product.id]: false,
      }));
    }, 320);
  };

  // Add to Cart
  const handleAddToCart = (deal: (typeof deals)[number]) => {
    const product = deal.product;

    const cartProduct: Product = {
      ...product,
      price: deal.price,
      originalPrice: deal.oldPrice,
      images: [deal.image],
    };

    addToCart(cartProduct);

    setJustAdded((prev) => ({
      ...prev,
      [product.id]: true,
    }));

    toast.success(`${deal.name} added to cart`);

    window.setTimeout(() => {
      setJustAdded((prev) => ({
        ...prev,
        [product.id]: false,
      }));
    }, 1500);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <style jsx>{`
        @keyframes dealFadeUp {
          0% {
            opacity: 0;
            transform: translateY(18px) scale(0.98);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes shimmerSweep {
          0% {
            transform: translateX(-130%) skewX(-18deg);
          }
          100% {
            transform: translateX(240%) skewX(-18deg);
          }
        }

        .animate-deal-card {
          animation: dealFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .group:hover .animate-shimmer {
          animation: shimmerSweep 0.85s ease-out;
        }
      `}</style>

      {/* Section Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0A9A73]/20 bg-[#EAF7F3] px-3 py-1 text-[11px] font-bold tracking-wider text-[#064E42] uppercase">
            <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#0A9A73]" />
            <span>Limited Time Pharmacy Drops</span>
          </div>

          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#071C1F] sm:text-3xl">
            Today&apos;s Best Deals
          </h2>

          <p className="mt-1 text-sm text-[#5C727D]">
            Exclusive healthcare offers at special prices.
          </p>
        </div>

        {/* Countdown + View All */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5ECEE] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-semibold text-[#071C1F]">
            <Clock className="h-3.5 w-3.5 text-[#0A9A73]" />

            <span className="text-[#5C727D]">Ends in</span>

            <span className="rounded-md bg-[#064E42] px-2 py-0.5 font-mono text-[11px] font-bold text-[#D9F52A]">
              {formatTwoDigits(hours)}:{formatTwoDigits(minutes)}:
              {formatTwoDigits(seconds)}
            </span>
          </div>

          <Link
            href="/offers"
            className="group/link inline-flex items-center gap-1 rounded-full border border-[#E5ECEE] bg-white px-4 py-1.5 text-xs font-bold text-[#071C1F] transition-all hover:border-[#0A9A73] hover:bg-[#EAF7F3]/50 hover:text-[#0A9A73]"
          >
            All Offers
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {deals.map((deal, index) => {
          const product = deal.product;

          const discount = getDiscountPercent(deal.price, deal.oldPrice);

          const savings = Math.max(0, deal.oldPrice - deal.price);

          const isSaved = wishlistLoaded ? isInWishlist(product.id) : false;

          const isPulsing = Boolean(heartPulse[product.id]);
          const isAdded = Boolean(justAdded[product.id]);

          const showImage = Boolean(deal.image) && !imgFailed[product.id];

          return (
            <article
              key={deal.id}
              style={{
                animationDelay: `${index * 90}ms`,
              }}
              className="animate-deal-card group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#E5ECEE] bg-white p-2.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0A9A73]/45 hover:shadow-lg sm:rounded-3xl sm:p-4"
            >
              <div>
                {/* Product Image */}
                <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#F4FAF8] to-[#EBF6F2] p-2 sm:h-44 sm:rounded-2xl sm:p-4">
                  <div
                    aria-hidden="true"
                    className="animate-shimmer pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent opacity-0 group-hover:opacity-100"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-24 w-24 rounded-full bg-[#0A9A73]/10 blur-xl transition-all group-hover:scale-125"
                  />

                  <Link
                    href={`/product/${deal.slug}`}
                    className="relative z-10 flex h-full w-full items-center justify-center"
                  >
                    {showImage ? (
                      <div className="relative h-24 w-24 sm:h-32 sm:w-32">
                        <Image
                          src={deal.image}
                          alt={deal.name}
                          fill
                          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 220px"
                          onError={() =>
                            setImgFailed((prev) => ({
                              ...prev,
                              [product.id]: true,
                            }))
                          }
                          className="object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                    ) : (
                      <span
                        role="img"
                        aria-label={deal.name}
                        className="text-5xl sm:text-6xl"
                      >
                        {deal.icon}
                      </span>
                    )}
                  </Link>

                  {/* Badges */}
                  <div className="absolute left-2 top-2 z-20 flex flex-wrap items-center gap-1">
                    <span className="rounded-full bg-[#D9F52A] px-2 py-0.5 text-[8px] font-extrabold text-[#064E42] sm:text-[10px]">
                      HOT DEAL
                    </span>

                    {discount > 0 && (
                      <span className="rounded-full bg-[#064E42] px-2 py-0.5 text-[8px] font-bold text-white sm:text-[10px]">
                        {discount}% OFF
                      </span>
                    )}
                  </div>

                  {/* Wishlist */}
                  <button
                    type="button"
                    onClick={() => handleWishlist(product)}
                    disabled={!wishlistLoaded}
                    aria-label={
                      isSaved ? "Already in wishlist" : "Add to wishlist"
                    }
                    aria-pressed={isSaved}
                    title={
                      isSaved ? "Already in your wishlist" : "Add to wishlist"
                    }
                    className={`absolute right-2 top-2 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E5ECEE] bg-white/95 shadow-sm transition-all disabled:cursor-not-allowed disabled:opacity-60 sm:h-9 sm:w-9 ${
                      isPulsing
                        ? "scale-125 border-rose-300"
                        : "hover:scale-105 hover:border-rose-200"
                    }`}
                  >
                    <Heart
                      size={16}
                      className={
                        isSaved
                          ? "fill-rose-500 text-rose-500"
                          : "text-[#5C727D]"
                      }
                    />
                  </button>

                  {/* Rating */}
                  <div className="absolute bottom-2 left-2 z-20 inline-flex items-center gap-1 rounded-full border border-[#E5ECEE] bg-white/95 px-2 py-0.5 text-[10px] font-bold text-[#071C1F] sm:bottom-3 sm:left-3 sm:text-[11px]">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {deal.rating.toFixed(1)}
                  </div>
                </div>

                {/* Product Information */}
                <div className="mt-3 flex flex-col gap-1 sm:mt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
                  <span className="truncate text-[9px] font-bold tracking-wide text-[#0A9A73] uppercase sm:text-[11px]">
                    {deal.category}
                  </span>

                  <span className="truncate text-[9px] text-[#5C727D] sm:text-[11px]">
                    {deal.packInfo}
                  </span>
                </div>

                {/* Product Name */}
                <Link href={`/product/${deal.slug}`} className="mt-1.5 block">
                  <h3 className="line-clamp-2 min-h-10 text-xs font-bold leading-snug text-[#071C1F] transition-colors group-hover:text-[#0A9A73] sm:min-h-[2.75rem] sm:text-base">
                    {deal.name}
                  </h3>
                </Link>

                {/* Price */}
                <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-dashed border-[#E5ECEE] pt-2 sm:mt-3 sm:justify-between sm:pt-3">
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <span className="text-base font-extrabold text-[#071C1F] sm:text-xl">
                      ₹{deal.price.toLocaleString("en-IN")}
                    </span>

                    <span className="text-[10px] text-[#5C727D] line-through sm:text-xs">
                      ₹{deal.oldPrice.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {savings > 0 && (
                    <span className="rounded-md bg-[#EAF7F3] px-1.5 py-0.5 text-[9px] font-bold text-[#064E42] sm:px-2 sm:text-[11px]">
                      Save ₹{savings}
                    </span>
                  )}
                </div>
              </div>

              {/* Add to Cart */}
              <div className="mt-3 space-y-2 sm:mt-4">
                <button
                  type="button"
                  onClick={() => handleAddToCart(deal)}
                  className={`inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full py-2 text-[10px] font-bold transition-all active:scale-95 sm:gap-2 sm:py-2.5 sm:text-xs ${
                    isAdded
                      ? "bg-[#0A9A73] text-white shadow-md"
                      : "bg-[#064E42] text-white hover:bg-[#0A9A73]"
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      Added
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      Add to Cart
                    </>
                  )}
                </button>

                <div className="hidden items-center justify-center gap-1 text-[10px] font-medium text-[#5C727D] sm:flex">
                  <ShieldCheck className="h-3 w-3 text-[#0A9A73]" />
                  <span>100% Genuine • Verified Batch</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Empty State */}
      {deals.length === 0 && (
        <p className="py-10 text-center text-sm text-slate-500">
          No matching products found. Please check your product slugs in
          data/products.ts.
        </p>
      )}
    </section>
  );
}
