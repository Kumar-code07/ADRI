import type { Metadata } from "next";
import Image from "next/image";
import { Award } from "lucide-react";
import { IMPACT_STATS, SPOTLIGHT } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { StatCounter } from "@/components/ui/StatCounter";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Major Achievements",
  description:
    "Milestones and high-impact moments from ADRI — recognition, collaborations and measurable impact across Bihar.",
};

export default function AchievementsPage() {
  return (
    <>
      <PageHero
        eyebrow="Major Achievements"
        title="Milestones & impact"
        lede="Three decades of evidence-led research, national recognition and measurable impact across Bihar."
        crumbs={[{ label: "Home", href: "/" }, { label: "Major Achievements" }]}
      />

      {/* Impact numbers */}
      <section className="bg-navy-texture py-section text-white">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {IMPACT_STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-serif text-4xl font-semibold text-white">
                  <StatCounter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-sm text-navy-100/80">{s.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Highlights */}
      <Container className="py-section">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-50 text-forest">
            <Award className="h-6 w-6" aria-hidden />
          </span>
          <h2 className="text-heading">Notable moments</h2>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SPOTLIGHT.map((item, i) => (
            <Reveal key={item.title} delay={i * 60}>
              <article className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-card">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-lg font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
