"use client";

import Link from "next/link";

import {
  Package,
  MapPin,
  User,
  FileText,
  Bell,
  ArrowRight,
  Heart,
  ShoppingBag,
  ShieldCheck,
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";

const accountLinks = [
  {
    title: "My Profile",
    description: "Manage your personal information.",
    href: "/account/profile",
    icon: User,
  },
  {
    title: "My Orders",
    description: "View and track your orders.",
    href: "/account/orders",
    icon: Package,
  },
  {
    title: "Saved Addresses",
    description: "Manage your delivery addresses.",
    href: "/account/addresses",
    icon: MapPin,
  },
  {
    title: "Prescriptions",
    description: "View your uploaded prescriptions.",
    href: "/account/prescriptions",
    icon: FileText,
  },
  {
    title: "Notifications",
    description: "Check your latest notifications.",
    href: "/account/notifications",
    icon: Bell,
  },
  {
    title: "My Wishlist",
    description: "View your favourite products.",
    href: "/account/wishlist",
    icon: Heart,
  },
  {
    title: "My Cart",
    description: "Continue your shopping.",
    href: "/cart",
    icon: ShoppingBag,
  },
];

export default function AccountPage() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white p-8 text-center">
        <ShieldCheck className="mx-auto text-green-600" size={40} />

        <h2 className="mt-4 text-xl font-bold text-gray-900">Please Login</h2>

        <p className="mt-2 text-sm text-gray-500">
          Login to access your MediHeal account.
        </p>

        <Link
          href="/login"
          className="mt-5 inline-flex rounded-xl bg-green-700 px-6 py-3 text-sm font-bold text-white hover:bg-green-800"
        >
          Login Now
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Welcome Section */}
      <div className="relative mb-7 overflow-hidden rounded-2xl bg-gradient-to-r from-green-700 to-emerald-600 p-6 text-white sm:p-8">
        <div className="relative z-10">
          <p className="text-sm font-medium text-green-100">
            Welcome to MediHeal
          </p>

          <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
            Hello, {user.name}!
          </h2>

          <p className="mt-2 max-w-lg text-sm leading-6 text-green-50">
            Manage your orders, profile and healthcare information from your
            personal account.
          </p>

          <Link
            href="/medicines"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-green-700 transition hover:bg-green-50"
          >
            Start Shopping
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/10" />
        <div className="absolute -bottom-20 right-20 h-48 w-48 rounded-full bg-white/10" />
      </div>

      {/* User Information */}
      <div className="mb-7 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-green-50 text-2xl font-extrabold text-green-700">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="h-full w-full object-cover"
              />
            ) : (
              user.name.charAt(0).toUpperCase()
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-bold text-gray-900">{user.name}</h3>

            <p className="mt-1 break-all text-sm text-gray-500">{user.email}</p>

            <p className="mt-1 text-sm text-gray-500">
              {user.phone || "Mobile number not added"}
            </p>
          </div>

          <Link
            href="/account/profile"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-green-200 px-4 py-2.5 text-sm font-semibold text-green-700 transition hover:bg-green-50"
          >
            Edit Profile
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Account Links */}
      <div className="mb-5">
        <h2 className="text-xl font-extrabold text-gray-900">My Account</h2>

        <p className="mt-1 text-sm text-gray-500">
          Manage your personal information and activities.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {accountLinks.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-green-50 p-3 text-green-700 transition group-hover:bg-green-700 group-hover:text-white">
                  <Icon size={23} />
                </div>

                <ArrowRight
                  size={19}
                  className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-green-700"
                />
              </div>

              <h3 className="mt-5 font-bold text-gray-900">{item.title}</h3>

              <p className="mt-2 text-sm text-gray-500">{item.description}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
