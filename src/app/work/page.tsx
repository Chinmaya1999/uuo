import { WorkSection } from "@/components/sections/WorkSection";
import { FinalCTA } from "@/components/sections/Home";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Our Work & Client Relationships", "Client relationships and areas of work at UUO Innovation: digital platforms, product and brand experiences and business solutions.", "/work");

export default function Page() {
  return (
    <>
      <WorkSection />
      <FinalCTA />
    </>
  );
}
