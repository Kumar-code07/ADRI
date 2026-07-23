import Link from "next/link";
import {
  HeartPulse, Leaf, Landmark, Sprout, Wheat, GraduationCap, ArrowUpRight,
} from "lucide-react";
import { RESEARCH_AREAS } from "@/lib/knowledge-repository";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";

const areaIcons = {
  "heart-pulse": HeartPulse,
  leaf: Leaf,
  landmark: Landmark,
  sprout: Sprout,
  wheat: Wheat,
  "graduation-cap": GraduationCap,
} as const;

/**
 * Homepage "Focus Areas" — the connected areas of inquiry ADRI works across,
 * surfaced from the same RESEARCH_AREAS data that powers the Research hub.
 */
export function FocusAreas() {
  return (
    <section
      id="focus-areas"
      className="scroll-mt-24 border-t border-line py-section"
      aria-labelledby="focus-areas-title"
    >
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="What we work on"
            title="Focus areas"
            lede="ADRI's research spans connected areas of development — grounded in field evidence from across Bihar."
            id="focus-areas-title"
            className="max-w-2xl"
          />
          <Button href="/knowledge-repository#areas" variant="secondary" withArrow className="shrink-0">
            Explore research areas
          </Button>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RESEARCH_AREAS.map((area, i) => {
            const Icon = areaIcons[area.icon];
            return (
              <Reveal key={area.id} delay={i * 70}>
                <Link
                  href="/knowledge-repository#areas"
                  className="group flex h-full flex-col rounded-card border border-line bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:border-forest/30 hover:shadow-card-hover"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-50 text-forest transition-colors group-hover:bg-forest group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-light transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-forest" aria-hidden />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-navy">{area.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{area.description}</p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
