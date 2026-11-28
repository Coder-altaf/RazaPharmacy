"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

import {
  LayoutDashboard,
  User,
  Package,
  MapPin,
  FileText,
  Bell,
  LogOut,
  ShieldAlert,
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

const menuItems = [
  {
    label: "Dashboard",
    href: "/account",
    icon: LayoutDashboard,
  },
  {
    label: "My Profile",
    href: "/account/profile",
    icon: User,
  },
  {
    label: "My Orders",
    href: "/account/orders",
    icon: Package,
  },
  {
    label: "Saved Addresses",
    href: "/account/addresses",
    icon: MapPin,
  },
  {
    label: "Prescriptions",
    href: "/account/prescriptions",
    icon: FileText,
  },
  {
    label: "Notifications",
    href: "/account/notifications",
    icon: Bell,
  },
];

export default function AccountSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const { user, logout, isLoading } = useAuth();

  const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  const handleLogout = () => {
    logout();

    setShowLogoutPopup(false);

    toast.success("Logged out successfully!");

    router.replace("/login");
  };

  return (
    <>
      <aside className="h-fit overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        {/* Account Header */}
        <div className="border-b border-gray-100 p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700">
            <User size={25} />
          </div>

          <h2 className="mt-3 font-bold text-gray-900">
            {isLoading ? "Loading..." : user?.name || "My Account"}
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            {user?.email || "Manage your account"}
          </p>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Account navigation"
          className="flex gap-2 overflow-x-auto p-3 lg:flex-col lg:gap-1 lg:overflow-visible"
        >
          {menuItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              item.href === "/account"
                ? pathname === "/account"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition lg:w-full ${
                  isActive
                    ? "bg-green-50 text-green-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-green-700"
                }`}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="border-t border-gray-100 p-3">
          <button
            type="button"
            onClick={() => setShowLogoutPopup(true)}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Logout Confirmation Popup */}
      {showLogoutPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
          onClick={() => setShowLogoutPopup(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
              <ShieldAlert size={28} />
            </div>

            <h3
              id="logout-title"
              className="mt-4 text-center text-lg font-bold text-gray-900"
            >
              Confirm Logout
            </h3>

            <p className="mt-2 text-center text-sm leading-6 text-gray-500">
              Are you sure you want to logout from your account?
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setShowLogoutPopup(false)}
                className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
