import Link from "next/link";
import { PUBLICATIONS } from "@/lib/research";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { PublicationCard } from "../cards/PublicationCard";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

// Quick entry points into the unified Research section (BR-08 discoverability).
const QUICK_LINKS = [
  { label: "All Publications", href: "/research/publications" },
  { label: "Policy Briefs", href: "/research/policy-briefs" },
  { label: "Research Reports", href: "/research/reports" },
  { label: "Working Papers", href: "/research/working-papers" },
];

/**
 * Homepage publications surface (BR-03): the most recent policy briefs, reports
 * and working papers, pulled from the same data that powers the Research section
 * so the homepage stays in sync with the unified knowledge repository.
 */
export function LatestPublications() {
  const recent = [...PUBLICATIONS]
    .filter((p) => p.type !== "Newsletter")
    .sort((a, b) => b.year - a.year)
    .slice(0, 4);

  return (
    <section
      id="publications"
      className="scroll-mt-24 border-t border-line bg-ivory-deep/50 py-section"
      aria-labelledby="latest-pubs-title"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Knowledge Repository"
            title="Latest publications"
            lede="Recent policy briefs, research reports and working papers — all discoverable within ADRI's unified Research section."
            id="latest-pubs-title"
            className="max-w-2xl"
          />
          <Button href="/research/publications" variant="secondary" withArrow className="shrink-0">
            Browse all publications
          </Button>
        </div>

        {/* Type quick-links into the Research section */}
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
          {recent.map((pub, i) => (
            <Reveal key={pub.id} delay={i * 70}>
              <PublicationCard pub={pub} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
