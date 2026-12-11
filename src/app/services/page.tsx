import { PageHero } from "@/components/ui/PageHero";
import { Clients, FinalCTA, ServicesGrid } from "@/components/sections/Home";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Services: Design & Consulting, Sourcing, Manufacturing & Gifting", "Design and consulting, product development, global sourcing and manufacturing, customized merchandise and corporate gifting from UUO Innovation.", "/services");

export default function Services() {
  return (
    <>
      <PageHero crumbs={[{ label: "Services" }]} title="Services" intro="What UUO and its three businesses can do for your company." />
      <ServicesGrid />
      <Clients />
      <FinalCTA />
    </>
  );
}
