import type { Metadata } from "next";
import { SubpageShell } from "@/components/SubpageShell";
import { KnowledgeBaseClient } from "@/components/KnowledgeBaseClient";
import {
  INVESTOR_KB_META,
  INVESTOR_KB_SECTIONS,
} from "@/data/guides-and-company";

export const metadata: Metadata = {
  title: INVESTOR_KB_META.metaTitle,
  description: INVESTOR_KB_META.heroDescription,
  openGraph: {
    title: INVESTOR_KB_META.metaTitle,
    description: INVESTOR_KB_META.heroDescription,
    type: "website",
  },
};

export default function InvestorKnowledgeBasePage() {
  return (
    <SubpageShell>
      <KnowledgeBaseClient
        meta={INVESTOR_KB_META}
        sections={INVESTOR_KB_SECTIONS}
      />
    </SubpageShell>
  );
}
