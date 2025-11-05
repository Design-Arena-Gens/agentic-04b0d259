import { HeroSection } from "@/components/sections/hero";
import { FeatureShowcase } from "@/components/sections/feature-showcase";
import { ServiceGrid } from "@/components/sections/service-grid";
import { ProcessFlow } from "@/components/sections/process-flow";
import { BlogHighlight } from "@/components/sections/blog-highlight";
import { CtaBanner } from "@/components/sections/cta-banner";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeatureShowcase />
      <ServiceGrid />
      <ProcessFlow />
      <BlogHighlight />
      <CtaBanner />
    </>
  );
}
