/**
 * Central, editable company facts.
 * Anything left empty is NOT rendered on the site (no fake data).
 * Fill these in once verified.
 */
export const site = {
  name: "UUO Innovation Private Limited",
  short: "UUO Innovation",
  founded: 2019, // year shown in the copyright line
  tagline: "Innovation without boundaries.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "UUO Innovation is a business and product innovation company building, operating and scaling products, services and ventures across industries.",
  // TODO(client): add verified contact details
  contact: {
    email: "pradipta@uuoinnovation.com",
    phone: "",
    address: "UUO Innovation Private Limited, Bengaluru, Karnataka, India",
  },
  // TODO(client): add official social profiles { label: "LinkedIn", href: "https://..." }
  socials: [] as { label: string; href: string }[],
  // TODO(client): add only verified figures: { value: 12, suffix: "+", label: "..." }
  impact: [
    { value: 3, suffix: "", label: "Operating ventures under one parent company" },
    { value: 3, suffix: "", label: "Distinct business models: product, sourcing, personalization" },
  ] as { value: number; suffix: string; label: string }[],
};
