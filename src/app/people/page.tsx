import type { Metadata } from "next";
import { PEOPLE } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SampleNote } from "@/components/ui/SampleNote";
import { PersonCard } from "@/components/cards/PersonCard";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "People",
  description:
    "ADRI's faculty and researchers — each with a dedicated profile covering research areas, publications and contact details.",
};

export default function PeoplePage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="People"
        lede="ADRI's faculty and researchers bring together deep expertise across health, climate, governance and livelihoods."
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us", href: "/about" }, { label: "People" }]}
      />
      <div className="py-section">
        <SampleNote>
          Researcher profiles shown here use sample data. Each active faculty member and
          researcher will have an accurate, consent-based profile in the final build (BR-10).
        </SampleNote>

        <Container className="mt-10">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PEOPLE.map((person, i) => (
              <Reveal key={person.id} delay={i * 70}>
                <PersonCard person={person} />
              </Reveal>
            ))}
          </div>
        </Container>
      </div>
    </>
  );
}
