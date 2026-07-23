import { publicationsByType, type PublicationType } from "@/lib/knowledge-repository";
import { PageHero } from "./ui/PageHero";
import { Container } from "./ui/Container";
import { PublicationCard } from "./cards/PublicationCard";
import { Reveal } from "./ui/Reveal";
import { Button } from "./ui/Button";

/** Server component backing the dedicated Policy Briefs / Reports / Working Papers pages. */
export function PublicationTypeListing({
  type,
  title,
  lede,
}: {
  type: PublicationType;
  title: string;
  lede: string;
}) {
  const pubs = publicationsByType(type);

  return (
    <>
      <PageHero
        eyebrow="Knowledge Repository"
        title={title}
        lede={lede}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Knowledge Repository", href: "/knowledge-repository" },
          { label: title },
        ]}
      />
      <Container className="py-section">
        {pubs.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pubs.map((pub, i) => (
              <Reveal key={pub.id} delay={Math.min(i, 6) * 60}>
                <PublicationCard pub={pub} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="rounded-card border border-dashed border-line bg-white/60 p-12 text-center">
            <p className="font-serif text-lg text-navy">Nothing published here yet.</p>
            <p className="mt-2 text-sm text-slate">Check back soon, or browse all publications.</p>
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <Button href="/knowledge-repository/publications" variant="secondary" withArrow>
            Browse all publications
          </Button>
        </div>
      </Container>
    </>
  );
}
