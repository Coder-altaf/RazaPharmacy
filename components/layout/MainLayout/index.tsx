import { Suspense } from "react";

import TopBar from "../TopBar";
import Navbar from "../Navbar";
import Footer from "../Footer";
import MobileNavbar from "../MobileNavbar";

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <TopBar />

      {/* Desktop Navbar */}
      <Suspense fallback={<div className="hidden h-32 md:block" />}>
        <Navbar />
      </Suspense>

      {/* Main Content */}
      <main className="min-h-[60vh] pb-16 md:pb-0">{children}</main>

      <Footer />

      {/* Mobile Navbar */}
      <Suspense fallback={null}>
        <MobileNavbar />
      </Suspense>
    </div>
  );
}
