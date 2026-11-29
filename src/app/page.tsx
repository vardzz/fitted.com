import React from "react";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import ProofSection from "@/components/landing/ProofSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import BenefitsSection from "@/components/landing/BenefitsSection";
import FaqSection from "@/components/landing/FaqSection";
import BannerSection from "@/components/landing/BannerSection";
import FeedbackSection from "@/components/landing/FeedbackSection";
import Footer from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <div className="landing-viewport">
      <Navbar />
      <main style={{ flex: 1 }}>
        <HeroSection />
        <ProofSection />
        <HowItWorksSection />
        <BenefitsSection />
        <FaqSection />
        <BannerSection />
        <FeedbackSection />
      </main>
      <Footer />
    </div>
  );
}
