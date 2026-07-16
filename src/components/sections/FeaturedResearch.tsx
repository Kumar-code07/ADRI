import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FEATURED_RESEARCH } from "@/lib/content";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { cn } from "@/lib/utils";

export function FeaturedResearch() {
  const [feature, ...rest] = FEATURED_RESEARCH;

  return (
    <section id="featured-research" className="scroll-mt-24 py-section" aria-labelledby="fr-title">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Featured Research"
            title="Insights from ADRI"
            lede="A running view of ADRI's latest publications, ongoing projects, blogs and institutional milestones."
            id="fr-title"
            className="max-w-2xl"
          />
          <Button href="/research" variant="secondary" withArrow className="shrink-0">
            Explore all research
          </Button>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
          {/* Feature card spans two rows */}
          <Reveal className="lg:row-span-2">
            <Link
              href={feature.href}
              className="group flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-card bg-navy-texture p-8 text-white shadow-card transition-all hover:shadow-card-hover"
            >
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-eyebrow font-semibold uppercase text-forest-100">
                {feature.kind}
              </span>
              <h3 className="mt-4 max-w-md font-serif text-3xl font-semibold leading-tight text-white">
                {feature.title}
              </h3>
              <p className="mt-3 max-w-md text-navy-100/85">{feature.meta}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest-100">
                {feature.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
          </Reveal>

          {rest.map((card, i) => (
            <Reveal key={card.title} delay={i * 80}>
              <Link
                href={card.href}
                className={cn(
                  "group flex h-full flex-col rounded-card border border-line bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:border-forest/30 hover:shadow-card-hover"
                )}
              >
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                  {card.kind}
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-navy">
                  {card.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{card.meta}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                  {card.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
