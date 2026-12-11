export type Venture = {
  slug: string;
  name: string;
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
  points: string[];
  icon: "code" | "lightbulb" | "globe" | "briefcase" | "gift" | "pen";
  /** false = copy still needs confirming with UUO before publishing */
  verified: boolean;
  venture?: string;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  body: string[];
};
