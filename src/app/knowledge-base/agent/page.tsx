import type { Metadata } from "next";
import { SubpageShell } from "@/components/SubpageShell";
import { KnowledgeBaseClient } from "@/components/KnowledgeBaseClient";
import { AGENT_KB_META, AGENT_KB_TABS } from "@/data/guides-and-company";

export const metadata: Metadata = {
  title: AGENT_KB_META.metaTitle,
  description: AGENT_KB_META.heroDescription,
  openGraph: {
    title: AGENT_KB_META.metaTitle,
    description: AGENT_KB_META.heroDescription,
    type: "website",
  },
};

export default function AgentKnowledgeBasePage() {
  return (
    <SubpageShell>
      <KnowledgeBaseClient meta={AGENT_KB_META} flatTabs={AGENT_KB_TABS} />
    </SubpageShell>
  );
}
