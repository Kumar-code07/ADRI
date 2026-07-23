import { COLLABORATORS } from "@/lib/knowledge-repository";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

/**
 * Homepage Sponsors & Collaborators (Site Map §11). Names shown as monogram
 * cards — swap for partner logos when supplied.
 */
export function Sponsors() {
  return (
    <section id="sponsors" className="scroll-mt-24 py-section" aria-labelledby="sponsors-title">
      <Container>
        <SectionHeading
          eyebrow="Sponsors & Collaborators"
          title="Partners in evidence-led development"
          lede="ADRI works with research institutions, government bodies and development partners in India and abroad."
          align="center"
          id="sponsors-title"
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {COLLABORATORS.map((c, i) => (
            <Reveal key={c.name} delay={i * 60}>
              <div className="flex h-full flex-col items-center justify-center gap-3 rounded-card border border-line bg-white p-6 text-center shadow-card transition-all hover:-translate-y-1 hover:border-forest/30 hover:shadow-card-hover">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-texture font-serif text-lg font-semibold text-white"
                  aria-hidden
                >
                  {c.name
                    .replace(/\(.*\)/, "")
                    .trim()
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join("")}
                </span>
                <div>
                  <p className="text-sm font-semibold leading-snug text-navy">{c.name}</p>
                  <p className="mt-0.5 text-xs text-slate">{c.kind}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
