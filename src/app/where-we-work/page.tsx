import type { Metadata } from "next";
import Link from "next/link";
import { DISTRICTS } from "@/lib/districts";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { DistrictMap } from "@/components/DistrictMap";

export const metadata: Metadata = {
  title: "Where We Work",
  description:
    "ADRI works across all 38 districts of Bihar through research, field studies, policy engagement and development programmes.",
};

export default function WhereWeWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Explore Bihar"
        title="Where we work"
        lede="ADRI works across all 38 districts of Bihar through research, field studies, policy engagement and development programmes. Select a district to explore its focus areas."
        crumbs={[{ label: "Home", href: "/" }, { label: "Where We Work" }]}
      />

      <Container className="py-section">
        <DistrictMap />

        <div className="mt-16 border-t border-line pt-10">
          <h2 className="text-heading">All districts</h2>
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {[...DISTRICTS]
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((d) => (
                <Link
                  key={d.id}
                  href={`/where-we-work/${d.id}`}
                  className="rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-forest/40 hover:text-forest"
                >
                  {d.name}
                </Link>
              ))}
          </div>
        </div>
      </Container>
    </>
  );
}
