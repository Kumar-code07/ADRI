import { PageHero } from "./ui/PageHero";
import { Container } from "./ui/Container";

/** Shared shell for the footer legal pages (placeholder copy for the mock phase). */
export function LegalPage({ title, intro }: { title: string; intro: string }) {
  return (
    <>
      <PageHero title={title} crumbs={[{ label: "Home", href: "/" }, { label: title }]} />
      <Container className="py-section">
        <div className="max-w-prose">
          <p className="text-lg leading-relaxed text-slate">{intro}</p>
          <p className="mt-4 leading-relaxed text-slate">
            This is placeholder content for the front-end mock phase. Final {title.toLowerCase()}{" "}
            text will be provided by ADRI and reviewed against applicable accessibility and
            data-protection obligations.
          </p>
        </div>
      </Container>
    </>
  );
}
