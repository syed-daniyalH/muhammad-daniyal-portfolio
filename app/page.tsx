import React from "react";
import { HeroSection } from "@/components/home/hero-section";
import { InsightsTeaser } from "@/components/home/insights-teaser";
import { ProcessSection } from "@/components/home/process-section";
import { RoiSection } from "@/components/home/roi-section";
import { TechStackMarquee } from "@/components/home/tech-stack-marquee";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { WorkTeaser } from "@/components/home/work-teaser";

export default function HomePage(): React.JSX.Element {
  return (
    <main id="main-content" className="min-h-screen bg-background text-foreground">
      {/* 1. Outcome-led Hero with Proof Bar & Voice Audio Demo */}
      <HeroSection />

      {/* 2. Platform & Enterprise Architecture Marquee */}
      <TechStackMarquee />

      {/* 3. Verified Client & Operator Social Proof */}
      <TestimonialsSection />

      {/* 4. Featured Systems (Voice AI #1 + Business Metrics) */}
      <WorkTeaser />

      {/* 5. Defensible Multi-Variable ROI & Hours Reclaimed Calculator */}
      <RoiSection />

      {/* 6. Rigorous 5-Step Delivery Engineering Method */}
      <ProcessSection />

      {/* 7. Technical Insights & Architecture Articles */}
      <InsightsTeaser />
    </main>
  );
}
