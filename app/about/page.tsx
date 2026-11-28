import AboutHero from "@/components/about/AboutHero";
import TrustHighlights from "@/components/about/TrustHighlights";
import OurStory from "@/components/about/OurStory";
import MissionVision from "@/components/about/MissionVision";
import WhatWeOffer from "@/components/about/WhatWeOffer";
import WhyChooseUs from "@/components/about/WhyChooseUs";
import HowItWorks from "@/components/about/HowItWorks";
import OurCommitment from "@/components/about/OurCommitment";
import FAQ from "@/components/about/FAQ";
import AboutCTA from "@/components/about/AboutCTA";

export const metadata = {
  title: "About Us | MediHeal Pharmacy",
  description:
    "Learn about MediHeal Pharmacy, our mission, vision, healthcare services and commitment to making healthcare accessible.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F8FAFC]">
      {/* 1. Hero Section */}
      <AboutHero />

      {/* 2. Trust Highlights */}
      <TrustHighlights />

      {/* 3. Our Story */}
      <OurStory />

      {/* 4. Mission & Vision */}
      <MissionVision />

      {/* 5. What We Offer */}
      <WhatWeOffer />

      {/* 6. Why Choose Us */}
      <WhyChooseUs />

      {/* 7. How It Works */}
      <HowItWorks />

      {/* 8. Our Commitment */}
      <OurCommitment />

      {/* 9. Frequently Asked Questions */}
      <FAQ />

      {/* 10. Final CTA */}
      <AboutCTA />
    </main>
  );
}
