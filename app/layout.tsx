import type { Metadata } from "next";
import "./globals.css";

import { Toaster } from "react-hot-toast";

import MainLayout from "@/components/layout/MainLayout";

import { AuthProvider } from "@/context/AuthContext";
import { LocationProvider } from "@/context/LocationContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";

export const metadata: Metadata = {
  title: "MediHeal Pharmacy",
  description:
    "Your trusted online pharmacy for medicines and healthcare equipment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <AuthProvider>
          <LocationProvider>
            <CartProvider>
              <WishlistProvider>
                <MainLayout>{children}</MainLayout>

                {/* Toast Notifications */}
                <Toaster
                  position="top-right"
                  reverseOrder={false}
                  toastOptions={{
                    duration: 3000,
                    style: {
                      borderRadius: "10px",
                      background: "#ffffff",
                      color: "#333333",
                      fontSize: "14px",
                      fontWeight: "500",
                    },
                    success: {
                      iconTheme: {
                        primary: "#16a34a",
                        secondary: "#ffffff",
                      },
                    },
                    error: {
                      iconTheme: {
                        primary: "#dc2626",
                        secondary: "#ffffff",
                      },
                    },
                  }}
                />
              </WishlistProvider>
            </CartProvider>
          </LocationProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
