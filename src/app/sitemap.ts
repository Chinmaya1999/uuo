import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { ventures } from "@/data/ventures";
import { services } from "@/data/services";
import { publishedArticles } from "@/components/sections/InsightsFeed";

const BUILD_DATE = new Date();
const paths = ["", "/about", "/businesses", "/solutions", "/work", "/innovation", "/careers", "/contact", "/privacy", "/terms", ...ventures.map((v) => `/businesses/${v.slug}`), ...services.map((s) => `/solutions/${s.slug}`)];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await publishedArticles();
  const all = [...paths, ...(articles.length ? ["/insights", ...articles.map((a) => `/insights/${a.slug}`)] : [])];
  return all.map((p) => ({
    url: `${site.url}${p}`,
    lastModified: BUILD_DATE,
    changeFrequency: p === "" ? "weekly" : "monthly",
    priority: p === "" ? 1 : p === "/about" || p === "/businesses" ? 0.8 : p === "/privacy" || p === "/terms" ? 0.3 : 0.7,
  }));
}
