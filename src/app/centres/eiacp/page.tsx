import type { Metadata } from "next";
import { CENTRES_BY_ID } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";

const centre = CENTRES_BY_ID["eiacp"];

export const metadata: Metadata = {
  title: centre.fullName,
  description: centre.description,
};

export default function EiacpPage() {
  return (
    <>
      <PageHero
        eyebrow="Centre"
        title={centre.fullName}
        lede={centre.description}
        crumbs={[{ label: "Home", href: "/" }, { label: centre.name }]}
      />
      <Container className="py-section">
        <div className="max-w-prose space-y-4">
          <p className="text-lg leading-relaxed text-slate">
            {centre.fullName} ({centre.name}) is ADRI&apos;s centre for environmental information,
            public awareness, capacity-building and livelihood initiatives on environment and climate.
          </p>
          <p className="leading-relaxed text-slate">
            Detailed programme information for {centre.name} will be published here from ADRI&apos;s
            records.
          </p>
        </div>
      </Container>
    </>
  );
}
