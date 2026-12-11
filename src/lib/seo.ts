import type { Metadata } from "next";
import { site } from "@/data/site";

/** Per-page metadata. `absolute` skips the "— UUO Innovation" title suffix (used on the home page). */
export function pageMeta(title: string, description: string, path: string, opts: { absolute?: boolean } = {}): Metadata {
  const full = opts.absolute ? title : `${title} — ${site.short}`;
  return {
    title: opts.absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, type: "website", siteName: site.short, locale: "en_IN" },
    twitter: { card: "summary_large_image", title: full, description },
  };
}
