import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  ABOUT_STORY,
  LEADERSHIP,
  PEOPLE,
  IMPACT_STATS,
  ABOUT_SUBNAV,
} from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";
import { getInitials } from "@/lib/format";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Asian Development Research Institute (ADRI) — over three decades of evidence-led research and public policy engagement across Bihar.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Evidence-led research for inclusive development"
        lede="For over three decades, ADRI has connected rigorous field research with public dialogue to support practical development action across Bihar and beyond."
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Story */}
      <section id="story" className="scroll-mt-24 py-section">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <Reveal>
              <span className="eyebrow">
                <span className="h-px w-6 bg-current opacity-60" aria-hidden />
                Our story
              </span>
              <h2 className="mt-4 text-display-md">
                A research institution rooted in Bihar
              </h2>
              <div className="mt-6 space-y-4">
                {ABOUT_STORY.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="max-w-prose text-lg leading-relaxed text-slate"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-card shadow-card">
                <Image
                  src="/assets/old-site/hero-banner-4-silver-jubilee-conference.jpg"
                  alt="ADRI Silver Jubilee conference"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Milestones */}
      <section className="border-y border-line bg-ivory-deep/50 py-section">
        <Container>
          <SectionHeading eyebrow="Milestones" title="Our journey" />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_STORY.milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 70}>
                <li className="rounded-card border border-line bg-white p-6 shadow-card">
                  <p className="font-serif text-3xl font-semibold text-forest">
                    {m.year}
                  </p>
                  <p className="mt-2 text-sm text-slate">{m.label}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Values */}
      <section className="py-section">
        <Container>
          <SectionHeading
            eyebrow="What guides us"
            title="Our values"
            align="center"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_STORY.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 70}>
                <div className="h-full rounded-card border border-line bg-white p-6 shadow-card">
                  <h3 className="font-serif text-lg font-semibold text-navy">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {v.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Impact band */}
      <section className="bg-navy-texture py-section text-white">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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

      {/* Leadership */}
      <section id="leadership" className="scroll-mt-24 py-section">
        <Container>
          <SectionHeading
            eyebrow="Leadership"
            title="Guided by experience"
            lede="ADRI is governed by a board and leadership team committed to rigorous, independent research."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {LEADERSHIP.map((leader, i) => (
              <Reveal key={leader.role} delay={i * 70}>
                <div className="flex h-full flex-col rounded-card border border-line bg-white p-6 shadow-card">
                  <span
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-texture font-serif text-lg font-semibold text-white"
                    aria-hidden
                  >
                    {getInitials(
                      leader.name === leader.role ? "AD RI" : leader.name,
                    )}
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-navy">
                    {leader.role}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {leader.bio}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-card border border-line bg-white p-6 shadow-card sm:flex-row sm:items-center">
            <div>
              <h3 className="font-serif text-lg font-semibold text-navy">
                Meet our researchers
              </h3>
              <p className="mt-1 text-sm text-slate">
                {PEOPLE.length}+ faculty and researchers across health, climate,
                governance and livelihoods.
              </p>
            </div>
            <Link
              href="/people"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-forest"
            >
              View People
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </div>

          {/* Committees & governance */}
          <div
            id="committees"
            className="mt-12 scroll-mt-24 border-t border-line pt-10"
          >
            <h3 className="font-serif text-2xl font-semibold text-navy">
              Committees & governance
            </h3>
            <p className="mt-3 max-w-prose leading-relaxed text-slate">
              ADRI&apos;s research and operations are guided by an ADRI Society,
              a Board of Directors and standing committees responsible for
              research ethics, finance and academic oversight. Detailed
              committee composition and terms of reference will be published
              here from ADRI&apos;s records.
            </p>
          </div>
        </Container>
      </section>

      {/* Explore more of About Us */}
      <section className="border-t border-line bg-ivory-deep/50 py-section">
        <Container>
          <SectionHeading eyebrow="Explore" title="More about ADRI" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_SUBNAV.filter((i) => i.href.startsWith("/about/")).map(
              (item, idx) => (
                <Reveal key={item.href} delay={idx * 60}>
                  <Link
                    href={item.href}
                    className="group flex h-full items-center justify-between gap-3 rounded-card border border-line bg-white p-5 shadow-card transition-all hover:-translate-y-1 hover:border-forest/30 hover:shadow-card-hover"
                  >
                    <span className="font-serif text-lg font-semibold text-navy">
                      {item.label}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-slate transition-transform group-hover:translate-x-0.5 group-hover:text-forest"
                      aria-hidden
                    />
                  </Link>
                </Reveal>
              ),
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
