import type { Metadata } from "next";
import { SubpageShell } from "@/components/SubpageShell";
import { AboutPageClient } from "@/components/AboutPageClient";
import { ABOUT_DATA } from "@/data/guides-and-company";

export const metadata: Metadata = {
  title: ABOUT_DATA.metaTitle,
  description: ABOUT_DATA.metaDescription,
  openGraph: {
    title: ABOUT_DATA.metaTitle,
    description: ABOUT_DATA.metaDescription,
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <SubpageShell>
      <AboutPageClient />
    </SubpageShell>
  );
}
