import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

const ACTIONS = [
  { label: "Collaborate on research", href: "/knowledge-repository" },
  { label: "Explore publications", href: "/knowledge-repository/publications" },
  { label: "Attend an event", href: "/events" },
  { label: "Contact ADRI", href: "/contact" },
];

export function WorkWithUs() {
  return (
    <section className="py-section" aria-labelledby="cta-title">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[20px] bg-navy-texture px-6 py-14 text-center text-white sm:px-12 lg:py-20">
          <span className="eyebrow text-forest-100">
            Work With Us
          </span>
          <h2 id="cta-title" className="mx-auto mt-4 max-w-2xl text-display-md text-white">
            Join us in creating impact through research and collaboration
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-navy-100/85">
            Opportunities for researchers, interns, institutions and collaborators to contribute to ADRI's mission.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/contact#work-with-us" size="lg">
              Explore opportunities
            </Button>
            <Button href="/contact" variant="light" size="lg">
              Get in touch
            </Button>
          </div>

          <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-sm">
            {ACTIONS.map((a, i) => (
              <a
                key={a.label}
                href={a.href}
                className="flex items-center gap-2 text-navy-100/80 transition-colors hover:text-white"
              >
                {i > 0 ? <span className="text-white/20" aria-hidden>·</span> : null}
                {a.label}
              </a>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
