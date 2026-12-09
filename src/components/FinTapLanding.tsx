"use client";

import { useEffect, useRef, useState } from "react";
import { Header } from "./Header";
import { HeroStatsSection } from "./HeroStatsSection";
import { PartnerTicker } from "./PartnerTicker";
import { HowItWorksSection } from "./HowItWorksSection";
import { LatestRequestsSection } from "./LatestRequestsSection";
import { LightFeaturesSection } from "./LightFeaturesSection";
import { IntegrationsSection } from "./IntegrationsSection";
import { PricingSection } from "./PricingSection";
import { FaqSection } from "./FaqSection";
import { LatestInsightsSection } from "./LatestInsightsSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { SecurityShowcase } from "./SecurityShowcase";
import { DarkBentoSection } from "./DarkBentoSection";
import { DiscoverFooterSection } from "./DiscoverFooterSection";
import { FloatingCloudAccent } from "./FloatingClouds";

export function FinTapLanding() {
  const darkZoneRef = useRef<HTMLDivElement>(null);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const el = darkZoneRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsDark(entry.isIntersecting);
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -15% 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.transition =
      "background-color 450ms cubic-bezier(0.22, 1, 0.36, 1)";
    document.body.style.backgroundColor = isDark ? "#00010A" : "#FCFCFC";
    return () => {
      document.body.style.backgroundColor = "#FCFCFC";
    };
  }, [isDark]);

  return (
    <div
      style={{ backgroundColor: isDark ? "#00010A" : "#FCFCFC" }}
      className="relative min-h-screen w-full overflow-x-clip transition-colors duration-500 ease-out"
    >
      {/* Sticky Light/Dark Adaptive Header + Mobile Bottom Download Pill */}
      <Header isDark={isDark} heroDarkTop showMobileFloatingCta />

      <main className="relative z-10 w-full">
        {/* LIGHT ZONE */}
        <div className="relative w-full">
          <HeroStatsSection />
          <PartnerTicker />
          <HowItWorksSection />
          <LatestRequestsSection />
          <FloatingCloudAccent variant="horizon" />
          <LightFeaturesSection />
          <FloatingCloudAccent variant="split-left" />
          <IntegrationsSection />
          <TestimonialsSection />
          <PricingSection />
          <LatestInsightsSection />
          <FloatingCloudAccent variant="split-right" />
          <FaqSection />
        </div>

        {/* DARK ZONE (Triggers #FCFCFC -> #00010A theme transition) */}
        <div ref={darkZoneRef} className="relative w-full">
          <SecurityShowcase />
          <DarkBentoSection />
          <DiscoverFooterSection />
        </div>
      </main>
    </div>
  );
}
