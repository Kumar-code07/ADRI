import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SampleNote } from "@/components/ui/SampleNote";
import { PeopleExplorer } from "@/components/PeopleExplorer";

export const metadata: Metadata = {
  title: "People",
  description:
    "ADRI's people — academic staff, administrative staff, students and alumni, each with a dedicated profile.",
};

export default function PeoplePage({
  searchParams,
}: {
  searchParams: { group?: string };
}) {
  return (
    <>
      <PageHero
        eyebrow="People"
        title="The people behind ADRI"
        lede="Academic staff, administrative staff, students and alumni bringing together expertise across health, climate, governance and livelihoods."
        crumbs={[{ label: "Home", href: "/" }, { label: "People" }]}
      />
      <div className="py-section">
        <SampleNote>
          Profiles shown here use sample data. Each active member of staff, student and alumnus
          will have an accurate, consent-based profile in the final build (BR-10).
        </SampleNote>

        <Container className="mt-10">
          <PeopleExplorer initialGroup={searchParams.group ?? ""} />
        </Container>
      </div>
    </>
  );
}
