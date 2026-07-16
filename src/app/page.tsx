import { Hero } from "@/components/sections/Hero";
import { CentresStrip } from "@/components/sections/CentresStrip";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { ImpactDashboard } from "@/components/sections/ImpactDashboard";
import { WhereWeWork } from "@/components/sections/WhereWeWork";
import { FeaturedResearch } from "@/components/sections/FeaturedResearch";
import { Spotlight } from "@/components/sections/Spotlight";
import { Events } from "@/components/sections/Events";
import { Glimpses } from "@/components/sections/Glimpses";
import { WorkWithUs } from "@/components/sections/WorkWithUs";
import { Newsletter } from "@/components/sections/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CentresStrip />
      <AboutTeaser />
      <ImpactDashboard />
      <WhereWeWork />
      <FeaturedResearch />
      <Spotlight />
      <Events />
      <Glimpses />
      <WorkWithUs />
      <Newsletter />
    </>
  );
}
