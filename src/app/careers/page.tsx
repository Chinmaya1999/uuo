import { CareersSection } from "@/components/sections/CareersSection";
import { OpenPositions } from "@/components/sections/OpenPositions";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Careers at UUO Innovation", "Careers at UUO Innovation Private Limited: join the team behind napEazy, BulkBuyers and Adihuman.", "/careers");

export default function Careers() {
  return <CareersSection positions={<OpenPositions />} />;
}
