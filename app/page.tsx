import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { EstimateSection } from "@/components/sections/EstimateSection";
import { HomeHero } from "@/components/sections/HomeHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { projects } from "@/lib/content";
import { site } from "@/lib/site";

/** Home: full-screen footage hero with the quote form → services → before & after → estimate. */
export default function Home() {
  return (
    <>
      <HomeHero
        source="home-hero"
        title="Walls, ceilings & floors, finished right."
        intro={`${site.name} handles drywall, painting, flooring, electrical and HVAC for homes across ${site.county}, from a single repair to a full interior.`}
      />
      <ServicesGrid />
      <BeforeAfter projects={projects} />
      <EstimateSection source="home-footer" />
    </>
  );
}
