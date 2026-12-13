/** The three logo colours. Each page leads with one of them (nav underline, Contact button). */
export type Accent = "red" | "teal" | "orange";

export const accentText: Record<Accent, string> = { red: "text-red", teal: "text-teal", orange: "text-orange" };
export const accentBg: Record<Accent, string> = { red: "bg-red", teal: "bg-teal", orange: "bg-orange" };
/** Exact brand fills. Teal and orange are light, so they carry dark text for contrast. */
export const accentFill: Record<Accent, string> = {
  red: "bg-red text-white hover:shadow-[0_8px_30px_-6px_var(--color-red)] hover:brightness-110",
  teal: "bg-teal text-ink hover:shadow-[0_8px_30px_-6px_var(--color-teal)] hover:brightness-110",
  orange: "bg-orange text-ink hover:shadow-[0_8px_30px_-6px_var(--color-orange)] hover:brightness-110",
};
export const accentHover: Record<Accent, string> = {
  red: "hover:border-red hover:shadow-[0_0_32px_-12px_var(--color-red)]",
  teal: "hover:border-teal hover:shadow-[0_0_32px_-12px_var(--color-teal)]",
  orange: "hover:border-orange hover:shadow-[0_0_32px_-12px_var(--color-orange)]",
};

const pages: [string, Accent][] = [["/about", "teal"], ["/businesses", "orange"], ["/solutions", "red"], ["/work", "teal"], ["/contact", "orange"], ["/insights", "teal"]];

export const accentFor = (path: string): Accent => pages.find(([p]) => path === p || path.startsWith(p + "/"))?.[1] ?? "red";
