import type { Metadata } from "next";
import Link from "next/link";
import {
  HeartPulse, Leaf, Landmark, Sprout, Wheat, GraduationCap,
  ArrowRight, FileText, ScrollText, FlaskConical, BookMarked, FolderKanban, Users2,
} from "lucide-react";
import { RESEARCH_AREAS, PUBLICATIONS, PROJECTS } from "@/lib/research";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PublicationCard } from "@/components/cards/PublicationCard";
import { ProjectCard } from "@/components/cards/ProjectCard";

export const metadata: Metadata = {
  title: "Research",
  description:
    "ADRI's unified research repository — research areas, publications, policy briefs, reports, working papers, ongoing projects and collaborations.",
};

const areaIcons = {
  "heart-pulse": HeartPulse,
  leaf: Leaf,
  landmark: Landmark,
  sprout: Sprout,
  wheat: Wheat,
  "graduation-cap": GraduationCap,
} as const;

const SUBSECTIONS = [
  { label: "Publications", href: "/research/publications", icon: FileText, desc: "Full knowledge repository" },
  { label: "Policy Briefs", href: "/research/policy-briefs", icon: ScrollText, desc: "Evidence for policymakers" },
  { label: "Research Reports", href: "/research/reports", icon: BookMarked, desc: "In-depth study findings" },
  { label: "Working Papers", href: "/research/working-papers", icon: FlaskConical, desc: "Work in progress" },
  { label: "Ongoing Projects", href: "/research/projects", icon: FolderKanban, desc: "Active research programmes" },
  { label: "Collaborations", href: "/research/collaborations", icon: Users2, desc: "Partners & networks" },
];

export default function ResearchPage() {
  const featuredPubs = PUBLICATIONS.slice(0, 3);
  const ongoing = PROJECTS.filter((p) => p.status === "Ongoing").slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Research"
        title="A unified home for ADRI's research"
        lede="All of ADRI's research outputs in one place — from research areas and publications to policy briefs, reports, working papers, projects and collaborations."
        crumbs={[{ label: "Home", href: "/" }, { label: "Research" }]}
      />

      {/* Sub-section navigator */}
      <Container className="py-section">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SUBSECTIONS.map((s, i) => (
            <Reveal key={s.href} delay={i * 60}>
              <Link
                href={s.href}
                className="group flex items-center gap-4 rounded-card border border-line bg-white p-5 shadow-card transition-all hover:-translate-y-1 hover:border-forest/30 hover:shadow-card-hover"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy transition-colors group-hover:bg-forest group-hover:text-white">
                  <s.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="flex-1">
                  <span className="block font-serif text-lg font-semibold text-navy">{s.label}</span>
                  <span className="block text-sm text-slate">{s.desc}</span>
                </span>
                <ArrowRight className="h-4 w-4 text-slate transition-transform group-hover:translate-x-0.5 group-hover:text-forest" aria-hidden />
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Research areas */}
      <section id="areas" className="scroll-mt-24 border-y border-line bg-ivory-deep/50 py-section">
        <Container>
          <SectionHeading
            eyebrow="Research Areas"
            title="Where our work is focused"
            lede="Six connected areas of inquiry, grounded in field evidence from across Bihar."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {RESEARCH_AREAS.map((area, i) => {
              const Icon = areaIcons[area.icon];
              return (
                <Reveal key={area.id} delay={i * 60}>
                  <div className="flex h-full flex-col rounded-card border border-line bg-white p-6 shadow-card">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-50 text-forest">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-navy">{area.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">{area.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Featured publications */}
      <section className="py-section">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Latest" title="Recent publications" />
            <Link href="/research/publications" className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-800">
              View all publications →
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPubs.map((pub) => (
              <PublicationCard key={pub.id} pub={pub} />
            ))}
          </div>
        </Container>
      </section>

      {/* Ongoing projects */}
      <section className="border-t border-line bg-ivory-deep/50 py-section">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="In the field" title="Ongoing projects" />
            <Link href="/research/projects" className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-800">
              View all projects →
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ongoing.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
