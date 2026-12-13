import { BusinessesSection } from "@/components/sections/BusinessesSection";
import { FinalCTA } from "@/components/sections/Home";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Our Businesses: napEazy, BulkBuyers & Adihuman", "napEazy, BulkBuyers and Adihuman: the three businesses of UUO Innovation Private Limited.", "/businesses");

export default function Page() {
  return (
    <>
      <BusinessesSection />
      <FinalCTA />
    </>
  );
}
