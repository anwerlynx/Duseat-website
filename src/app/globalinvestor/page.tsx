import type { Metadata } from "next";
import { SubpageShell } from "@/components/SubpageShell";
import { GlobalInvestorClient } from "@/components/GlobalInvestorClient";
import { GLOBAL_INVESTOR_HUB } from "@/data/global-and-developers";

export const metadata: Metadata = {
  title: GLOBAL_INVESTOR_HUB.metaTitle,
  description:
    "Country-specific insights across 65+ markets and 6 continents helping global investors access Dubai and UAE real estate with RERA-verified agents, DLD escrow protection, zero property tax, and zero cold calls.",
  openGraph: {
    title: GLOBAL_INVESTOR_HUB.metaTitle,
    description:
      "Invest in Dubai from anywhere in the world — explore regional guides, legal protections, and verified UAE property offers on Duseat.",
    type: "website",
  },
};

export default function GlobalInvestorPage() {
  return (
    <SubpageShell>
      <GlobalInvestorClient />
    </SubpageShell>
  );
}
