import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { FinalCTA } from "@/components/sections/Home";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Solutions: Technology, Products & Business", "Technology and software, cloud and DevOps, digital transformation, product development, branding and business solutions from UUO Innovation.", "/solutions");

export default function Page() {
  return (
    <>
      <SolutionsSection />
      <FinalCTA />
    </>
  );
}
