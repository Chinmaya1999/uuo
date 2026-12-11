import type { Service } from "@/types";

/**
 * TODO(client): confirm each `verified: false` entry reflects services UUO
 * actually offers to external clients, then flip the flag.
 */
export const services: Service[] = [
  {
    slug: "design-consulting",
    title: "Design & Consulting",
    summary: "Design and consulting engagements for organisations, backed by our own product, sourcing and operations experience.",
    points: ["Product and brand design", "Business and operational consulting", "Hands-on delivery with in-house teams"],
    icon: "pen",
    verified: true,
  },
  {
    slug: "digital-technology",
    title: "Digital & Technology Solutions",
    summary: "Websites, e-commerce storefronts and workflow tools for commerce and operations.",
    points: ["E-commerce and storefronts", "Web development", "Process digitization"],
    icon: "code",
    verified: false,
  },
  {
    slug: "product-innovation",
    title: "Product Innovation & Development",
    summary: "From first idea to finished product: design, prototyping and launch, informed by our own product business.",
    points: ["Concept and ergonomic design", "Prototyping and development", "Product-led brand building"],
    icon: "lightbulb",
    verified: true,
    venture: "napeazy",
  },
  {
    slug: "sourcing-manufacturing",
    title: "Global Sourcing & Manufacturing",
    summary: "Sourcing, production and supply-chain execution for brands, delivered through BulkBuyers.",
    points: ["Vendor and raw-material sourcing", "Manufacturing and quality control", "Shipment and delivery"],
    icon: "globe",
    verified: true,
    venture: "bulkbuyers",
  },
  {
    slug: "business-operations",
    title: "Business & Operational Solutions",
    summary: "Practical support for setting up, running and scaling a business.",
    points: ["Venture building and go-to-market", "Operational set-up", "Partnership development"],
    icon: "briefcase",
    verified: false,
  },
  {
    slug: "merchandise-corporate",
    title: "Customized Merchandise & Corporate Gifting",
    summary: "Branded merchandise, employee kits and corporate gifts, delivered through Adihuman.",
    points: ["Custom apparel and accessories", "Corporate gifting and employee kits", "Awards and recognition"],
    icon: "gift",
    verified: true,
    venture: "adihuman",
  },
];
