import { About, BrandStrip, Businesses, FinalCTA, Hero, Process, Products, ServicesGrid, WhyUUO } from "@/components/sections/Home";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "UUO Innovation Private Limited | UUO — Innovation without boundaries",
  "UUO Innovation Private Limited (UUO) is the parent company of napEazy, BulkBuyers and Adihuman: ergonomic travel and comfort products, global sourcing and manufacturing, personalized merchandise and corporate gifting.",
  "/",
  { absolute: true },
);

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
