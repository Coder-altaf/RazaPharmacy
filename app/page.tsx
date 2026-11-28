// import Navbar from "@/components/layout/Navbar/pag";
// import Footer from "@/components/layout/Footer";

import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import TodaysBestDeals from "@/components/home/TodaysBestDeals";
import PromoBanners from "@/components/home/PromoBanners";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import RecentProducts from "@/components/home/RecentProducts";
import TrustSection from "@/components/home/TrustSection";
import CustomerTestimonials from "@/components/home/CustomerTestimonials";

export default function HomePage() {
  return (
    <>
      {/* <Navbar /> */}

      <main className="min-h-screen bg-[#F7FAFC]">
        <HeroSection />
        <CategorySection />
        <TodaysBestDeals />
        <PromoBanners />
        <FeaturedProducts />
        <RecentProducts />
        <TrustSection />
        <CustomerTestimonials />
      </main>

      {/* <Footer /> */}
    </>
  );
}
