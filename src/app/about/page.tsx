import { AboutSection } from "@/components/sections/AboutSection";
import { FinalCTA } from "@/components/sections/Home";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("About UUO Innovation Private Limited", "About UUO Innovation Private Limited (UUO): the parent company building and scaling napEazy, BulkBuyers and Adihuman across product, sourcing and personalization.", "/about");

export default function Page() {
  return (
    <>
      <AboutSection />
      <FinalCTA />
    </>
  );
}
