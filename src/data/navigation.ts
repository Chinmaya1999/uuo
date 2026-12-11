import { posts } from "@/data/posts";

const items = [
  { label: "About", href: "/about" },
  { label: "Our Businesses", href: "/ecosystem", children: true },
  { label: "Services", href: "/services" },
  { label: "Innovation", href: "/innovation" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
] as const;

/** Insights stays out of the menu until the first article is published (an empty page only hurts visitors and SEO). */
export const nav = items.filter((i) => i.href !== "/insights" || posts.length > 0);

export const footerLegal = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
] as const;
