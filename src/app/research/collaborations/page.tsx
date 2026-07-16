import type { Metadata } from "next";
import { Handshake } from "lucide-react";
import { COLLABORATORS } from "@/lib/research";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Research Collaborations",
  description:
    "ADRI's research partnerships with institutions, government and civil society for development-focused research.",
};

export default function CollaborationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Research"
        title="Research Collaborations"
        lede="ADRI partners with institutions, government and civil society to produce development-focused research with real-world impact."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Research", href: "/research" },
          { label: "Collaborations" },
        ]}
      />
      <Container className="py-section">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COLLABORATORS.map((c, i) => (
            <Reveal key={c.name} delay={i * 60}>
              <div className="flex h-full items-start gap-4 rounded-card border border-line bg-white p-6 shadow-card">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest">
                  <Handshake className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-navy">{c.name}</h3>
                  <p className="mt-1 text-sm text-slate">{c.kind}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 rounded-card bg-navy-texture px-6 py-12 text-center text-white sm:px-12">
          <h2 className="mx-auto max-w-2xl text-heading text-white">
            Interested in collaborating with ADRI?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-navy-100/85">
            We welcome partnerships with research institutions, government bodies and civil-society
            organisations working on development.
          </p>
          <div className="mt-6 flex justify-center">
            <Button href="/contact#work-with-us" size="lg">
              Start a conversation
            </Button>
          </div>
        </div>
      </Container>
    </>
  );
}
