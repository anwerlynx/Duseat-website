import type { Metadata } from "next";
import { SubpageShell } from "@/components/SubpageShell";
import { BlogIndexClient } from "@/components/BlogIndexClient";
import { BLOG_HEADER } from "@/data/blog";

export const metadata: Metadata = {
  title: BLOG_HEADER.metaTitle,
  description: BLOG_HEADER.description[0],
  openGraph: {
    title: BLOG_HEADER.metaTitle,
    description: BLOG_HEADER.description[0],
    type: "website",
    images: [
      {
        url: BLOG_HEADER.coverSrc,
        width: BLOG_HEADER.coverWidth,
        height: BLOG_HEADER.coverHeight,
        alt: BLOG_HEADER.title,
      },
    ],
  },
};

export default function BlogPage() {
  return (
    <SubpageShell>
      <BlogIndexClient />
    </SubpageShell>
  );
}
