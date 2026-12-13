import Image from "next/image";
import { ventures } from "@/data/ventures";

/** Official venture logo on a tile that suits its colours (the page background is dark). */
export function VentureLogo({ slug, height = 40 }: { slug: string; height?: number }) {
  const v = ventures.find((x) => x.slug === slug)!;
  const width = Math.round((height * v.logoWidth) / v.logoHeight);
  return (
    <span className={`inline-flex rounded-md ${v.logoOnDark ? "bg-ink p-1" : "bg-white px-3 py-2"}`}>
      <Image src={v.logo} alt={v.name} width={width} height={height} style={{ width, height }} />
    </span>
  );
}
