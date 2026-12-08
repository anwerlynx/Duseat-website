import type { Metadata } from "next";
import { SubpageShell } from "@/components/SubpageShell";
import { LegalPolicyClient } from "@/components/LegalPolicyClient";
import { LEGAL_META } from "@/data/guides-and-company";

export const metadata: Metadata = {
  title: LEGAL_META.metaTitle,
  description: LEGAL_META.heroSubtitle,
  openGraph: {
    title: LEGAL_META.metaTitle,
    description: LEGAL_META.heroSubtitle,
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <SubpageShell>
      <LegalPolicyClient />
    </SubpageShell>
  );
}
