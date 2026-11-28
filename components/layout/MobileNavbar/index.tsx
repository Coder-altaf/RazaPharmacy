"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

import {
  Home,
  LayoutGrid,
  UserRound,
  ChevronUp,
  X,
  Heart,
  Pill,
  Stethoscope,
  Baby,
  Activity,
  Sparkles,
  HeartPulse,
  type LucideIcon,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

interface CategoryOption {
  id: string;
  name: string;
  href: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  { label: "Home", href: "/", icon: Home },
  { label: "Categories", href: "/categories", icon: LayoutGrid },
  { label: "Medicines", href: "/medicines", icon: Pill },
  { label: "Wishlist", href: "/wishlist", icon: Heart },
  { label: "Account", href: "/account", icon: UserRound },
];

const categories: CategoryOption[] = [
  {
    id: "medicines",
    name: "Medicines",
    href: "/medicines",
    icon: Pill,
  },
  {
    id: "personal-care",
    name: "Personal Care",
    href: "/personal-care",
    icon: Sparkles,
  },
  {
    id: "medical-devices",
    name: "Medical Devices",
    href: "/equipment",
    icon: Stethoscope,
  },
  {
    id: "diabetic-care",
    name: "Diabetic Care",
    href: "/categories/diabetic-care",
    icon: Activity,
  },
  {
    id: "baby-care",
    name: "Baby Care",
    href: "/categories/baby-care",
    icon: Baby,
  },
  {
    id: "healthcare",
    name: "Healthcare",
    href: "/categories/healthcare",
    icon: HeartPulse,
  },
];

function MobileNavbarContent() {
  const pathname = usePathname();
  const [showCategories, setShowCategories] = useState(false);

  const isActiveRoute = (href: string) => {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isCategoryRoute = categories.some((category) =>
    isActiveRoute(category.href),
  );

  useEffect(() => {
    setShowCategories(false);
  }, [pathname]);

  useEffect(() => {
    if (!showCategories) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowCategories(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showCategories]);

  return (
    <>
      {/* Categories Popup */}
      {showCategories && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shop Categories"
          className="fixed inset-0 z-[100] flex items-end bg-black/40 backdrop-blur-[2px]"
          onClick={() => setShowCategories(false)}
        >
          <div
            className="w-full rounded-t-[28px] border-t border-gray-100 bg-white px-4 pb-6 pt-3 shadow-2xl animate-in slide-in-from-bottom duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-gray-200" />

            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">
                  Shop Categories
                </h2>

                <p className="mt-0.5 text-xs text-gray-500">
                  Find everything for your health
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowCategories(false)}
                aria-label="Close categories"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-gray-200"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {categories.map(({ id, name, href, icon: Icon }) => {
                const active = isActiveRoute(href);

                return (
                  <Link
                    key={id}
                    href={href}
                    onClick={() => setShowCategories(false)}
                    className={`flex min-h-[105px] flex-col items-center justify-center gap-2 rounded-2xl border p-3 transition-all active:scale-[0.97] ${
                      active
                        ? "border-[#087E68]/30 bg-[#E9F5EF]"
                        : "border-gray-100 bg-gray-50 hover:border-[#087E68]/30 hover:bg-[#E9F5EF]"
                    }`}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#087E68] shadow-sm">
                      <Icon size={21} strokeWidth={1.8} />
                    </div>

                    <span className="text-center text-[11px] font-bold leading-tight text-gray-800">
                      {name}
                    </span>
                  </Link>
                );
              })}
            </div>

            <p className="mt-4 text-center text-[10px] text-gray-400">
              Your health, our priority
            </p>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-[90] border-t border-gray-100 bg-white/95 backdrop-blur-xl md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="mx-auto grid max-w-[500px] grid-cols-5 px-1">
          {navItems.map(({ label, href, icon: Icon }) => {
            const isCategory = label === "Categories";

            const isActive = isCategory
              ? showCategories || isCategoryRoute
              : isActiveRoute(href);

            if (isCategory) {
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setShowCategories((prev) => !prev)}
                  aria-expanded={showCategories}
                  aria-haspopup="dialog"
                  className={`relative flex min-h-[58px] flex-col items-center justify-center gap-1 transition-colors ${
                    isActive ? "text-[#087E68]" : "text-gray-500"
                  }`}
                >
                  {isActive && (
                    <span className="absolute top-0 h-[2px] w-8 rounded-full bg-[#087E68]" />
                  )}

                  <div className="relative">
                    <Icon size={21} strokeWidth={isActive ? 2.4 : 1.9} />

                    <ChevronUp
                      size={11}
                      className={`absolute -right-3 -top-1 transition-transform duration-200 ${
                        showCategories ? "rotate-180" : ""
                      }`}
                    />
                  </div>

                  <span
                    className={`text-[10px] ${
                      isActive ? "font-extrabold" : "font-medium"
                    }`}
                  >
                    {label}
                  </span>
                </button>
              );
            }

            return (
              <Link
                key={label}
                href={href}
                onClick={() => setShowCategories(false)}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex min-h-[58px] flex-col items-center justify-center gap-1 transition-colors ${
                  isActive ? "text-[#087E68]" : "text-gray-500"
                }`}
              >
                {isActive && (
                  <span className="absolute top-0 h-[2px] w-8 rounded-full bg-[#087E68]" />
                )}

                <Icon size={21} strokeWidth={isActive ? 2.4 : 1.9} />

                <span
                  className={`text-[10px] ${
                    isActive ? "font-extrabold" : "font-medium"
                  }`}
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}

export default function MobileNavbar() {
  return (
    <Suspense fallback={null}>
      <MobileNavbarContent />
    </Suspense>
  );
}
