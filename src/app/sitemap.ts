import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { ventures } from "@/data/ventures";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/ecosystem", "/services", "/innovation", "/insights", "/careers", "/contact", "/privacy", "/terms", ...ventures.map((v) => `/ecosystem/${v.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date(), priority: p === "" ? 1 : 0.7 }));
}
