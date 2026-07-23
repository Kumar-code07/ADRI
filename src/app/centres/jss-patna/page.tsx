import type { Metadata } from "next";
import { CENTRES_BY_ID } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";

const centre = CENTRES_BY_ID["jss-patna"];

export const metadata: Metadata = {
  title: centre.fullName,
  description: centre.description,
};

export default function JssPatnaPage() {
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
            {centre.fullName} ({centre.name}) is one of ADRI&apos;s dedicated centres, focused on
            skill development, vocational training and adult education for underserved communities
            across Bihar.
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
