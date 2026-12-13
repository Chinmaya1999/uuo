export type Venture = {
  slug: string;
  name: string;
  /** Brand colour from the UUO palette used for this business across the site */
  theme: "red" | "teal" | "orange";
  category: string;
  cardText: string;
  cardImage: string;
  cardAlt: string;
  /** Short descriptor shown under the name */
  tagline: string;
  short: string;
  long: string;
  url: string;
  /** Official brand colour (from the venture's own logo) */
  accent: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  /** logo is light-coloured and needs a dark tile */
  logoOnDark?: boolean;
  does: string[];
  audience: string;
  image: string;
  imageAlt: string;
  focus?: string;
  gallery: string[];
  /** Venture-published public contact details */
  contact?: { phone?: string; address?: string };
};

export type Service = {
  slug: string;
  title: string;
  summary: string;
  icon: "code" | "cloud" | "layers" | "box" | "pen" | "chart";
  accent: "red" | "teal" | "orange";
  /** Enquiry type pre-selected on the contact form */
  inquiry: string;
  overview: string;
  capabilities: string[];
  technologies: string[];
  benefits: string[];
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  body: string[];
};
