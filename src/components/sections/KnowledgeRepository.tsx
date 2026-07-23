import Link from "next/link";
import { PUBLICATIONS } from "@/lib/knowledge-repository";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { PublicationCard } from "../cards/PublicationCard";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

// Quick entry points into the Knowledge Repository (Site Map §4).
const QUICK_LINKS = [
  { label: "All Publications", href: "/knowledge-repository/publications" },
  { label: "Research Papers", href: "/knowledge-repository/research-papers" },
  { label: "Reports", href: "/knowledge-repository/reports" },
  { label: "Policy Briefs", href: "/knowledge-repository/policy-briefs" },
  { label: "Knowledge Resources", href: "/knowledge-repository/knowledge-resources" },
];

/**
 * Homepage Knowledge Repository (Site Map §07) — featured research outputs,
 * pulled from the same data that powers the repository so they stay in sync.
 */
export function KnowledgeRepository() {
  const featured = [...PUBLICATIONS]
    .filter((p) => p.type !== "Newsletter")
    .sort((a, b) => b.year - a.year)
    .slice(0, 4);

  return (
    <section
      id="knowledge-repository"
      className="scroll-mt-24 border-t border-line bg-ivory-deep/50 py-section"
      aria-labelledby="kr-title"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Knowledge Repository"
            title="Featured research outputs"
            lede="ADRI's centralised hub for research — publications, research papers, reports, policy briefs, knowledge resources and the archive."
            id="kr-title"
            className="max-w-2xl"
          />
          <Button href="/knowledge-repository" variant="secondary" withArrow className="shrink-0">
            Explore the repository
          </Button>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-line bg-white px-4 py-1.5 text-sm text-ink/75 transition-colors hover:border-forest/40 hover:text-forest"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((pub, i) => (
            <Reveal key={pub.id} delay={i * 70}>
              <PublicationCard pub={pub} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
