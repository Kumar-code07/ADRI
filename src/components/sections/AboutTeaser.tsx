import Image from "next/image";
import { ABOUT_TEASER } from "@/lib/content";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

export function AboutTeaser() {
  return (
    <section className="py-section" aria-labelledby="about-teaser-title">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <span className="eyebrow">
              <span className="h-px w-6 bg-current opacity-60" aria-hidden />
              {ABOUT_TEASER.eyebrow}
            </span>
            <h2 id="about-teaser-title" className="mt-4 text-display-md">
              {ABOUT_TEASER.title}
            </h2>
            <div className="mt-6 space-y-4">
              {ABOUT_TEASER.paragraphs.map((p) => (
                <p key={p} className="max-w-prose text-lg leading-relaxed text-slate">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-8">
              <Button href={ABOUT_TEASER.ctaHref} withArrow>
                {ABOUT_TEASER.ctaLabel}
              </Button>
            </div>
          </Reveal>

          <Reveal className="order-1 lg:order-2" delay={120}>
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-card">
                <Image
                  src="/assets/old-site/event-team-group-photo.jpg"
                  alt="ADRI research team"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              {/* Overlapping accent card */}
              <div className="absolute -bottom-6 -left-6 hidden rounded-card border border-line bg-white p-5 shadow-card sm:block">
                <p className="font-serif text-4xl font-semibold text-forest">25</p>
                <p className="mt-1 max-w-[9rem] text-xs leading-snug text-slate">
                  years connecting evidence to public policy
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
