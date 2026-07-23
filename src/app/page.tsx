import { Hero } from "@/components/sections/Hero";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { FocusAreas } from "@/components/sections/FocusAreas";
import { ImpactDashboard } from "@/components/sections/ImpactDashboard";
import { KnowledgeRepository } from "@/components/sections/KnowledgeRepository";
import { Spotlight } from "@/components/sections/Spotlight";
import { Events } from "@/components/sections/Events";
import { WorkWithUs } from "@/components/sections/WorkWithUs";
import { Sponsors } from "@/components/sections/Sponsors";

// Homepage order follows the approved site map (§5).
export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutTeaser />
      <FocusAreas />
      <ImpactDashboard />
      <KnowledgeRepository />
      <Spotlight />
      <Events />
      <WorkWithUs />
      <Sponsors />
    </>
  );
}
