import type { Metadata } from "next";
import { createMetadata } from "@/config/seo";
import HeroSection from "@/components/case-studies/khans-trading/HeroSection";
import ChallengeSection from "@/components/case-studies/khans-trading/ChallengeSection";
import StrategicApproach from "@/components/case-studies/khans-trading/StrategicApproach";
import SolutionOutcome from "@/components/case-studies/khans-trading/SolutionOutcome";
import CaseStudyCTA from "@/components/case-studies/khans-trading/CaseStudyCTA";

export const metadata: Metadata = createMetadata({
  title: "Khans Trading Ltd — Premium Vehicle Dealership Platform",
  description:
    "Case study: How we built a premium vehicle dealership platform for Khans Trading Ltd in Mombasa — category-based inventory browsing, transparent pricing, and direct WhatsApp enquiry and reservation flows.",
  path: "/work/khans-trading",
  ogImage: "/assets/khans-trading.webp",
  ogType: "article",
});

export default function KhansTradingPage() {
  return (
    <>
      <HeroSection />
      <ChallengeSection />
      <StrategicApproach />
      <SolutionOutcome />
      <CaseStudyCTA />
    </>
  );
}
