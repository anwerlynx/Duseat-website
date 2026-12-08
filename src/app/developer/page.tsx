import type { Metadata } from "next";
import { SubpageShell } from "@/components/SubpageShell";
import { DeveloperDirectoryClient } from "@/components/DeveloperDirectoryClient";
import { DEVELOPER_HUB } from "@/data/global-and-developers";

export const metadata: Metadata = {
  title: DEVELOPER_HUB.metaTitle,
  description:
    "Discover leading RERA-registered real estate developers shaping Dubai, Abu Dhabi, and Sharjah — Emaar, DAMAC, Meraas, Sobha Realty, Aldar, Nakheel, Binghatti, Omniyat, Majid Al Futtaim, and Arada — and connect with verified UAE agents on Duseat.",
  openGraph: {
    title: DEVELOPER_HUB.metaTitle,
    description:
      "Compare top UAE real estate developers, flagship communities, rental yields, and escrow-protected off-plan vs. ready property opportunities through Duseat.",
    type: "website",
  },
};

export default function DeveloperDirectoryPage() {
  return (
    <SubpageShell>
      <DeveloperDirectoryClient />
    </SubpageShell>
  );
}
