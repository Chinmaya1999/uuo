import { PageHero } from "@/components/ui/PageHero";
import { Businesses, FinalCTA } from "@/components/sections/Home";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Our Businesses: napEazy, BulkBuyers & Adihuman", "napEazy, BulkBuyers and Adihuman: the three businesses of UUO Innovation Private Limited.", "/ecosystem");

export default function Ecosystem() {
  return (
    <>
      <PageHero crumbs={[{ label: "Our Businesses" }]} title="Our businesses" intro="napEazy, BulkBuyers and Adihuman each serve a different customer, and share one parent company." />
      <Businesses />
      <FinalCTA />
    </>
  );
}
