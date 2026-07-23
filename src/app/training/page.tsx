import type { Metadata } from "next";
import { GraduationCap, Briefcase, Presentation, BadgeCheck, Check } from "lucide-react";
import { TRAINING } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Training",
  description:
    "ADRI's training programmes, research internships and workshops build research, data and policy-analysis capacity for students, researchers and practitioners.",
};

const icons = {
  graduation: GraduationCap,
  briefcase: Briefcase,
  presentation: Presentation,
} as const;

export default function TrainingPage() {
  return (
    <>
      <PageHero
        eyebrow="Training"
        title="Building research & policy capacity"
        lede="Training programmes, research internships and workshops that develop skills in research, data and evidence-led policy — for students, early-career researchers and partner institutions."
        crumbs={[{ label: "Home", href: "/" }, { label: "Training" }]}
      />

      <Container className="py-section">
        <div className="space-y-16">
          {TRAINING.map((prog) => {
            const Icon = icons[prog.icon];
            return (
              <section key={prog.id} id={prog.id} className="scroll-mt-28">
                <Reveal>
                  <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
                    <div>
                      <span className="eyebrow">
                        <span className="h-px w-6 bg-current opacity-60" aria-hidden />
                        {prog.eyebrow}
                      </span>
                      <h2 className="mt-4 flex items-center gap-3 text-display-md">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest">
                          <Icon className="h-6 w-6" aria-hidden />
                        </span>
                        {prog.title}
                      </h2>
                      <p className="mt-4 max-w-prose text-lg leading-relaxed text-slate">
                        {prog.description}
                      </p>
                    </div>
                    <ul className="grid content-start gap-3 sm:grid-cols-1">
                      {prog.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 rounded-card border border-line bg-white p-4 shadow-card"
                        >
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest-50 text-forest">
                            <Check className="h-4 w-4" aria-hidden />
                          </span>
                          <span className="text-ink/85">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </section>
            );
          })}
        </div>

        {/* Certificate verification CTA */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 rounded-card border border-forest/30 bg-forest-50 p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest text-white">
              <BadgeCheck className="h-6 w-6" aria-hidden />
            </span>
            <div>
              <h2 className="font-serif text-lg font-semibold text-navy">Completed a programme with ADRI?</h2>
              <p className="mt-1 text-sm text-slate">
                Verify your certificate and download your copy using your certificate ID.
              </p>
            </div>
          </div>
          <Button href="/verify-certificate" className="shrink-0" withArrow>
            Verify certificate
          </Button>
        </div>

        <p className="mt-8 text-sm text-slate">
          Programme details shown here are sample content for the mock phase; live courses,
          schedules and applications will be published from ADRI&apos;s records.
        </p>
      </Container>
    </>
  );
}
