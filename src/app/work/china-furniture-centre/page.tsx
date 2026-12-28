import type { Metadata } from "next";
import { createMetadata } from "@/config/seo";
import HeroSection from "@/components/case-studies/china-furniture-centre/HeroSection";
import ChallengeSection from "@/components/case-studies/china-furniture-centre/ChallengeSection";
import StrategicApproach from "@/components/case-studies/china-furniture-centre/StrategicApproach";
import SolutionOutcome from "@/components/case-studies/china-furniture-centre/SolutionOutcome";
import CaseStudyCTA from "@/components/case-studies/china-furniture-centre/CaseStudyCTA";

export const metadata: Metadata = createMetadata({
  title: "China Furniture Centre — Furniture Catalog & Trade Enquiry Platform",
  description:
    "Case study: How we built a Next.js catalog platform for China Furniture Centre (Foshan Furniture Industry Limited) in Mombasa — curated home, office, and outdoor furniture collections with direct WhatsApp trade enquiry flows.",
  path: "/work/china-furniture-centre",
  ogImage: "/assets/china-furniture-centre.webp",
  ogType: "article",
});

export default function ChinaFurnitureCentrePage() {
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
