import type { Metadata } from "next";
import { SubpageShell } from "@/components/SubpageShell";
import { GlobalAgentsClient } from "@/components/GlobalAgentsClient";

export const metadata: Metadata = {
  title: "Global Agents – Connect with International UAE Property Investors | Duseat",
  description:
    "Join Duseat as a RERA-verified UAE real estate agent. Receive structured buying requests from investors across 65+ countries, submit tailored offers, and keep 100% of your commission.",
  openGraph: {
    title: "Global Agents – Close International UAE Deals Without Cold Calling | Duseat",
    description:
      "Connect directly with high-intent global investors looking for Dubai and UAE real estate. Zero cold calling, DuSeat Club merit ranking, and transparent monthly plans.",
    type: "website",
  },
};

export default function GlobalAgentsPage() {
  return (
    <SubpageShell>
      <GlobalAgentsClient />
    </SubpageShell>
  );
}
