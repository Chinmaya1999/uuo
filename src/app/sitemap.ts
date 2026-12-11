import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { ventures } from "@/data/ventures";
import { posts } from "@/data/posts";

const BUILD_DATE = new Date();
const paths = ["", "/about", "/ecosystem", "/services", "/innovation", ...(posts.length ? ["/insights"] : []), "/careers", "/contact", "/privacy", "/terms", ...ventures.map((v) => `/ecosystem/${v.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    lastModified: BUILD_DATE,
    changeFrequency: p === "" ? "weekly" : "monthly",
    priority: p === "" ? 1 : p === "/about" || p === "/ecosystem" ? 0.8 : p === "/privacy" || p === "/terms" ? 0.3 : 0.7,
  }));
}
