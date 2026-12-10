import { About, BrandStrip, Businesses, FinalCTA, Hero, Process, Products, ServicesGrid, WhyUUO } from "@/components/sections/Home";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("UUO Innovation Private Limited", "Parent company of napEazy, BulkBuyers and Adihuman: ergonomic products, global sourcing and manufacturing, personalized merchandise and corporate gifting.", "/");

export default function Home() {
  return (
    <>
      <Hero />
      <BrandStrip />
      <About />
      <Businesses />
      <Products />
      <ServicesGrid compact />
      <Process />
      <WhyUUO />
      <FinalCTA />
    </>
  );
}
