import type { Metadata } from "next";
import { site } from "@/data/site";

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} — ${site.short}`, description, url: path, type: "website" },
    twitter: { card: "summary_large_image", title: `${title} — ${site.short}`, description },
  };
}
