import type { Service } from "@/types";

/**
 * Solutions as listed in the approved page design.
 * The detail copy (overview, capabilities, technologies, benefits) is a first draft.
 * TODO(client): confirm each service and each technology is actually offered before launch.
 */
export const services: Service[] = [
  {
    slug: "technology-software", title: "Technology & Software", summary: "Custom software, web and mobile applications.", icon: "code", accent: "red", inquiry: "Technology Services",
    overview: "Software built around how your business works, from a first web application to the internal tools your team uses every day.",
    capabilities: ["Web applications and portals", "Mobile applications", "E-commerce storefronts", "APIs and system integrations"],
    technologies: ["TypeScript", "React and Next.js", "Node.js", "Tailwind CSS"],
    benefits: ["Fits your process instead of forcing a new one", "Releases in small steps you can review", "Code and data stay yours to extend"],
  },
  {
    slug: "cloud-devops", title: "Cloud & DevOps", summary: "Cloud infrastructure, automation and reliable operations.", icon: "cloud", accent: "teal", inquiry: "Technology Services",
    overview: "Hosting and delivery set up so that releases are routine and problems are noticed early.",
    capabilities: ["Cloud set-up and migration", "Automated build and deployment", "Containerised applications", "Monitoring and backups"],
    technologies: ["AWS", "Docker", "GitHub Actions", "Linux"],
    benefits: ["Fewer manual release steps", "Clearer view of what is running", "Infrastructure that can be rebuilt when needed"],
  },
  {
    slug: "digital-transformation", title: "Digital Transformation", summary: "Modernize systems, processes and business operations.", icon: "layers", accent: "orange", inquiry: "Technology Services",
    overview: "Replacing manual and disconnected work with systems that share information.",
    capabilities: ["Process review and mapping", "Workflow digitization", "Legacy system modernization", "Team hand-over and training"],
    technologies: ["Workflow tools", "Web platforms", "System integrations", "Reporting dashboards"],
    benefits: ["Less repeated data entry", "Records that are easier to find", "Change introduced one process at a time"],
  },
  {
    slug: "product-development", title: "Product Development", summary: "Product strategy, design, development and go-to-market.", icon: "box", accent: "orange", inquiry: "Product Innovation",
    overview: "From first idea to finished product, informed by our own product business, napEazy.",
    capabilities: ["Product strategy and research", "Concept and ergonomic design", "Prototyping and testing", "Manufacturing and go-to-market"],
    technologies: ["Ergonomic and material research", "Sampling and prototyping", "Vendor sourcing", "Quality control"],
    benefits: ["Problems found at sample stage", "Design and production considered together", "Sourcing support through BulkBuyers"],
  },
  {
    slug: "branding-experiences", title: "Branding & Digital Experiences", summary: "Brand identity, digital presence and engaging experiences.", icon: "pen", accent: "red", inquiry: "Business Partnership",
    overview: "A consistent identity across your website, products and the things you hand to people.",
    capabilities: ["Brand identity and guidelines", "Website and interface design", "Packaging and print", "Branded merchandise and gifting"],
    technologies: ["Design systems", "Interface prototyping", "Responsive web", "Print and embroidery through Adihuman"],
    benefits: ["One recognisable look everywhere", "Designs that are ready to produce", "Digital and physical handled together"],
  },
  {
    slug: "business-solutions", title: "Business Solutions", summary: "Technology-enabled solutions to improve business performance.", icon: "chart", accent: "orange", inquiry: "Business Partnership",
    overview: "Practical support for setting up, running and growing a business.",
    capabilities: ["Business and operational consulting", "Venture building and go-to-market", "Operational set-up", "Partnership development"],
    technologies: ["Operational dashboards", "Commerce platforms", "Workflow automation", "Data reporting"],
    benefits: ["Advice from people who run businesses", "A plan sized to your team", "Help with delivery, not only recommendations"],
  },
];
