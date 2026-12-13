import { Hero } from "@/components/sections/Home";
import { AboutSection } from "@/components/sections/AboutSection";
import { BusinessesSection } from "@/components/sections/BusinessesSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { CareersSection } from "@/components/sections/CareersSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "UUO Innovation Private Limited | UUO — Innovation without boundaries",
  "UUO Innovation Private Limited (UUO) is the parent company of napEazy, BulkBuyers and Adihuman: ergonomic travel and comfort products, global sourcing and manufacturing, personalized merchandise and corporate gifting.",
  "/",
  { absolute: true },
);

/** Home scrolls through every section, in the same order as the menu. Each one also has its own page. */
export default function Home() {
  return (
    <>
      <Hero />
      <div id="about" className="scroll-mt-16 lg:scroll-mt-20"><AboutSection home /></div>
      <div id="businesses" className="scroll-mt-16 lg:scroll-mt-20"><BusinessesSection home /></div>
      <div id="solutions" className="scroll-mt-16 lg:scroll-mt-20"><SolutionsSection home /></div>
      <div id="work" className="scroll-mt-16 lg:scroll-mt-20"><WorkSection home /></div>
      <div id="insights" className="scroll-mt-16 lg:scroll-mt-20"><InsightsSection home /></div>
      <div id="careers" className="scroll-mt-16 lg:scroll-mt-20"><CareersSection home /></div>
      <div id="contact" className="scroll-mt-16 lg:scroll-mt-20"><ContactSection home /></div>
    </>
  );
}
