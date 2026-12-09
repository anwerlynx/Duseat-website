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
import { useTheme } from "./ThemeProvider";

export function FinTapLanding() {
  const { isDarkTheme } = useTheme();
  const lowerZoneRef = useRef<HTMLDivElement>(null);
  const [inLowerZone, setInLowerZone] = useState(false);

  useEffect(() => {
    const el = lowerZoneRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInLowerZone(entry.isIntersecting);
      },
      {
        threshold: 0,
        // Wait until the lower showcase rises well into the viewport so FAQ stays crisp
        rootMargin: "-12% 0px -42% 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /**
   * Signature inverted contrast polarity:
   * - Light Mode: Upper Zone = Light (#FCFCFC)  -->  Lower Zone = Dark (#09090B)
   * - Dark Mode:  Upper Zone = Dark  (#09090B)  -->  Lower Zone = Light (#FAFAFA)
   */
  const canvasIsDark = isDarkTheme ? !inLowerZone : inLowerZone;
  const activeCanvasBg = isDarkTheme
    ? inLowerZone
      ? "#FAFAFA"
      : "#09090B"
    : inLowerZone
      ? "#09090B"
      : "#FCFCFC";

  useEffect(() => {
    document.body.style.transition =
      "background-color 450ms cubic-bezier(0.22, 1, 0.36, 1)";
    document.body.style.backgroundColor = activeCanvasBg;
    return () => {
      document.body.style.backgroundColor = isDarkTheme ? "#09090B" : "#FCFCFC";
    };
  }, [activeCanvasBg, isDarkTheme]);

  return (
    <div
      style={{ backgroundColor: activeCanvasBg }}
      className="relative min-h-screen w-full overflow-x-clip transition-colors duration-500 ease-out"
    >
      {/* Sticky Adaptive Chrom Glass Header with Framer Theme Toggle */}
      <Header isDark={canvasIsDark} heroDarkTop showMobileFloatingCta />

      <main className="relative z-10 w-full">
        {/* UPPER ZONE (Light in Light Mode, Obsidian Dark in Dark Mode) */}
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
          <FaqSection canvasIsDark={canvasIsDark} />
        </div>

        {/* LOWER CONTRAST ZONE (Dark in Light Mode, Crisp Light in Dark Mode!) */}
        <div ref={lowerZoneRef} className="relative w-full">
          <SecurityShowcase inverted={isDarkTheme} />
          <DarkBentoSection inverted={isDarkTheme} />
          <DiscoverFooterSection inverted={isDarkTheme} />
        </div>
      </main>
    </div>
  );
}
