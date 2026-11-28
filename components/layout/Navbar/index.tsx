"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  ShoppingCart,
  Tag,
  Heart,
  UserRound,
  LayoutGrid,
  Pill,
  Sparkles,
  Activity,
  Stethoscope,
  Baby,
  ShieldPlus,
  Home,
  Menu,
  X,
  ChevronDown,
  Headphones,
  Info,
} from "lucide-react";

import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

import SearchBar from "@/components/search/SearchBar";

const categories = [
  {
    label: "All Categories",
    slug: "all",
    href: "/categories",
    icon: LayoutGrid,
  },
  {
    label: "Home",
    slug: "home",
    href: "/",
    icon: Home,
  },
  {
    label: "Medicines",
    slug: "medicines",
    href: "/categories/medicines",
    icon: Pill,
  },
  {
    label: "Personal Care",
    slug: "personal-care",
    href: "/categories/personal-care",
    icon: Sparkles,
  },
  {
    label: "Diabetic Care",
    slug: "diabetic-care",
    href: "/categories/diabetic-care",
    icon: Activity,
  },
  {
    label: "Medical Equipment",
    slug: "medical-equipment",
    href: "/categories/medical-equipment",
    icon: Stethoscope,
  },
  {
    label: "Baby Care",
    slug: "baby-care",
    href: "/categories/baby-care",
    icon: Baby,
  },
  {
    label: "Healthcare",
    slug: "healthcare",
    href: "/categories/healthcare",
    icon: ShieldPlus,
  },
  {
    label: "First Aid",
    slug: "first-aid",
    href: "/categories/first-aid",
    icon: ShieldPlus,
  },
];

export default function Navbar() {
  const pathname = usePathname();

  const { cartCount } = useCart();
  const { user, isAuthenticated, isLoading } = useAuth();

  const [isMounted, setIsMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const activeCartCount = isMounted ? cartCount : 0;

  const activeCategorySlug =
    pathname === "/"
      ? "home"
      : pathname?.startsWith("/categories/")
        ? pathname.split("/")[2] || "all"
        : pathname === "/categories"
          ? "all"
          : null;

  const isAboutActive = pathname === "/about";
  const isContactActive = pathname === "/contact";

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#DCEAE6] bg-white shadow-[0_3px_15px_rgba(15,60,55,0.06)]">
      {/* MAIN NAVBAR */}

      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center gap-3 px-3 sm:px-5 lg:px-6">
        {/* Mobile Menu Button */}

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#173C43] transition hover:bg-[#EAF7F2] hover:text-[#07966F] md:hidden"
        >
          {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* LOGO */}

        <Link
          href="/"
          className="flex shrink-0 items-center gap-2"
          aria-label="Pharmacy Home"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#07966F] to-[#087B91] text-white shadow-md shadow-emerald-100">
            <Pill size={25} strokeWidth={2.2} />
          </div>

          <div className="leading-tight">
            <h1 className="text-lg font-extrabold tracking-tight text-[#15363D] sm:text-xl">
              Raza<span className="text-[#07966F]"> Pharmacy</span>
            </h1>

            <p className="text-[9px] font-bold tracking-[1.8px] text-[#71858B] sm:text-[10px]">
              YOUR HEALTH, OUR PRIORITY
            </p>
          </div>
        </Link>

        {/* DESKTOP SEARCH */}

        <div className="hidden min-w-0 flex-1 justify-center px-3 md:flex lg:px-6">
          <SearchBar className="mx-auto w-full max-w-xl" />
        </div>

        {/* RIGHT ACTIONS */}

        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
          {/* OFFERS */}

          <Link
            href="/offers"
            className="hidden items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-[#405B62] transition hover:bg-[#EAF7F2] hover:text-[#078A68] lg:flex"
          >
            <Tag size={19} className="text-[#07966F]" />
            <span>Offers</span>
          </Link>

          {/* ABOUT US */}

          <Link
            href="/about"
            aria-label="About Us"
            className={`hidden h-10 items-center gap-2 rounded-xl px-3 text-sm font-bold transition lg:flex ${
              isAboutActive
                ? "bg-[#E7F6EF] text-[#078A68]"
                : "text-[#405B62] hover:bg-[#EAF7F2] hover:text-[#078A68]"
            }`}
          >
            <Info size={19} className="text-[#07966F]" />
            <span>About Us</span>
          </Link>

          {/* CONTACT */}

          <Link
            href="/contact"
            aria-label="Contact Us"
            className={`hidden h-10 items-center gap-2 rounded-xl px-3 text-sm font-bold transition lg:flex ${
              isContactActive
                ? "bg-[#E7F6EF] text-[#078A68]"
                : "text-[#405B62] hover:bg-[#EAF7F2] hover:text-[#078A68]"
            }`}
          >
            <Headphones size={19} className="text-[#07966F]" />
            <span>Contact</span>
          </Link>

          {/* WISHLIST */}

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-[#405B62] transition hover:bg-[#FFF0F1] hover:text-[#E34F67]"
          >
            <Heart size={21} />
          </Link>

          {/* ACCOUNT / LOGIN */}

          {isMounted && !isLoading && (
            <Link
              href={isAuthenticated ? "/account" : "/login"}
              aria-label={isAuthenticated ? "My Account" : "Login"}
              className="hidden h-10 items-center justify-center gap-2 rounded-xl px-3 text-[#405B62] transition hover:bg-[#EAF7F2] hover:text-[#078A68] sm:flex"
            >
              <UserRound size={21} className="text-[#07966F]" />

              <span className="max-w-[100px] truncate text-sm font-bold">
                {isAuthenticated && user ? user.name : "Login"}
              </span>
            </Link>
          )}

          {/* CART */}

          <Link
            href="/cart"
            aria-label={`Shopping cart with ${activeCartCount} items`}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7F6EF] text-[#078A68] transition hover:bg-[#D4F0E3]"
          >
            <ShoppingCart size={21} />

            {activeCartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full border-2 border-white bg-[#EF5361] px-1 text-[10px] font-bold text-white">
                {activeCartCount > 99 ? "99+" : activeCartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* MOBILE SEARCH */}

      <div className="border-t border-[#E5EFEB] px-3 pb-3 pt-2 md:hidden">
        <SearchBar className="w-full" />
      </div>

      {/* DESKTOP CATEGORY NAVIGATION */}

      <div className="hidden border-t border-[#E5EFEB] md:block">
        <nav className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-2 lg:px-6">
          {categories.map((category) => {
            const Icon = category.icon;

            const isActive = activeCategorySlug === category.slug;

            return (
              <Link
                key={category.slug}
                href={category.href}
                className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold transition lg:text-sm ${
                  isActive
                    ? "bg-[#E7F6EF] text-[#078A68]"
                    : "text-[#405B62] hover:bg-[#F0F8F5] hover:text-[#078A68]"
                }`}
              >
                <Icon
                  size={16}
                  className={isActive ? "text-[#07966F]" : "text-[#718A88]"}
                />
                {category.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* MOBILE MENU */}

      {mobileMenuOpen && (
        <div className="absolute left-0 right-0 top-full z-50 border-t border-[#E5EFEB] bg-white shadow-xl md:hidden">
          <div className="max-h-[75vh] overflow-y-auto p-4">
            {/* MOBILE ACCOUNT */}

            {isMounted && !isLoading && (
              <Link
                href={isAuthenticated ? "/account" : "/login"}
                className="mb-3 flex items-center gap-3 rounded-xl border border-[#D8EEE4] bg-[#EAF7F2] p-3 text-sm font-bold text-[#087B68]"
              >
                <UserRound size={20} />
                {isAuthenticated && user ? user.name : "Login"}
              </Link>
            )}

            {/* MOBILE OFFERS */}

            <Link
              href="/offers"
              className="mb-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#405B62] transition hover:bg-[#EAF7F2] hover:text-[#078A68]"
            >
              <Tag size={19} className="text-[#07966F]" />
              Offers
            </Link>

            {/* MOBILE ABOUT */}

            <Link
              href="/about"
              className={`mb-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold transition ${
                isAboutActive
                  ? "bg-[#E7F6EF] text-[#078A68]"
                  : "text-[#405B62] hover:bg-[#EAF7F2] hover:text-[#078A68]"
              }`}
            >
              <Info size={19} className="text-[#07966F]" />
              About Us
            </Link>

            {/* MOBILE CONTACT */}

            <Link
              href="/contact"
              className={`mb-3 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold transition ${
                isContactActive
                  ? "bg-[#E7F6EF] text-[#078A68]"
                  : "text-[#405B62] hover:bg-[#EAF7F2] hover:text-[#078A68]"
              }`}
            >
              <Headphones size={19} className="text-[#07966F]" />
              Contact Us
            </Link>

            {/* CATEGORY HEADING */}

            <div className="mb-3 flex items-center justify-between border-b border-[#E5EFEB] pb-3">
              <h3 className="text-sm font-extrabold text-[#173C43]">
                Shop By Category
              </h3>

              <ChevronDown size={17} className="text-[#718A88]" />
            </div>

            {/* MOBILE CATEGORIES */}

            <div className="grid grid-cols-2 gap-2">
              {categories.map((category) => {
                const Icon = category.icon;

                const isActive = activeCategorySlug === category.slug;

                return (
                  <Link
                    key={category.slug}
                    href={category.href}
                    className={`flex items-center gap-2 rounded-xl border p-3 text-xs font-bold transition ${
                      isActive
                        ? "border-[#B8E4D0] bg-[#EAF7F2] text-[#078A68]"
                        : "border-[#E5EFEB] text-[#405B62] hover:border-[#B8E4D0] hover:bg-[#F0F8F5]"
                    }`}
                  >
                    <Icon
                      size={17}
                      className={`shrink-0 ${
                        isActive ? "text-[#07966F]" : "text-[#718A88]"
                      }`}
                    />

                    <span className="line-clamp-1">{category.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
