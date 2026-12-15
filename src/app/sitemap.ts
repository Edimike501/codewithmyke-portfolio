import { siteConfig } from "@/lib/seo";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "#about",
    "#stack",
    "#architecture",
    "#projects",
    "#partners",
    "#contact"
  ];

  return pages
    .filter((page) => !page.startsWith("#"))
    .map((page) => ({
      url: `${siteConfig.url}${page ? `/${page}` : "/"}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1
    }));
}
