export const nav = [
  { label: "About", href: "/about" },
  { label: "Our Businesses", href: "/ecosystem", children: true },
  { label: "Services", href: "/services" },
  { label: "Innovation", href: "/innovation" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
] as const;

export const footerLegal = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
] as const;
