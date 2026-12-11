import { PageHero } from "@/components/ui/PageHero";
import { FinalCTA, ServicesGrid } from "@/components/sections/Home";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Services: Sourcing, Manufacturing & Corporate Gifting", "Product development, global sourcing and manufacturing, customized merchandise and corporate gifting from UUO Innovation.", "/services");

export default function Services() {
  return (
    <>
      <PageHero crumbs={[{ label: "Services" }]} title="Services" intro="What UUO and its three businesses can do for your company." />
      <ServicesGrid />
      <FinalCTA />
    </>
  );
}
