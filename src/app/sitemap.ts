import type { MetadataRoute } from "next";
import { BLOG_ARTICLES } from "@/data/blog";

const BASE_URL = "https://duseat.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, priority: 1.0, changeFrequency: "weekly" },
    { url: `${BASE_URL}/globalinvestor`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${BASE_URL}/globalagents`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${BASE_URL}/developer`, priority: 0.85, changeFrequency: "weekly" },
    { url: `${BASE_URL}/blog`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${BASE_URL}/about`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${BASE_URL}/knowledge-base/investor`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${BASE_URL}/knowledge-base/agent`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${BASE_URL}/privacy-policy`, priority: 0.4, changeFrequency: "yearly" },
    { url: `${BASE_URL}/QR`, priority: 0.6, changeFrequency: "monthly" },
  ];

  const blogRoutes: MetadataRoute.Sitemap = BLOG_ARTICLES.map((article) => ({
    url: `${BASE_URL}/blog/${article.slug}`,
    lastModified: article.publishedIso,
    priority: 0.75,
    changeFrequency: "monthly",
  }));

  return [...staticRoutes, ...blogRoutes];
}
