import { Hero } from "@/components/sections/Hero";
import { CentresStrip } from "@/components/sections/CentresStrip";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { FocusAreas } from "@/components/sections/FocusAreas";
import { ImpactDashboard } from "@/components/sections/ImpactDashboard";
import { WhereWeWork } from "@/components/sections/WhereWeWork";
import { FeaturedResearch } from "@/components/sections/FeaturedResearch";
import { LatestPublications } from "@/components/sections/LatestPublications";
import { Spotlight } from "@/components/sections/Spotlight";
import { Events } from "@/components/sections/Events";
import { Glimpses } from "@/components/sections/Glimpses";
import { WorkWithUs } from "@/components/sections/WorkWithUs";
import { Newsletter } from "@/components/sections/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* <CentresStrip /> */}
      <AboutTeaser />
      <FocusAreas />
      <ImpactDashboard />
      <FeaturedResearch />
      <WhereWeWork />
      <LatestPublications />
      <Spotlight />
      <Events />
      {/* <Glimpses /> */}
      <WorkWithUs />
      <Newsletter />
    </>
  );
}
