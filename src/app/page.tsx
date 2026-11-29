import React from "react";
import HeroSection from "@/components/landing/HeroSection";
import ProofSection from "@/components/landing/ProofSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import BenefitsSection from "@/components/landing/BenefitsSection";
import FaqSection from "@/components/landing/FaqSection";
import BannerSection from "@/components/landing/BannerSection";
import FeedbackSection from "@/components/landing/FeedbackSection";

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <ProofSection />
      <HowItWorksSection />
      <BenefitsSection />
      <FaqSection />
      <BannerSection />
      <FeedbackSection />
    </>
  );
}
