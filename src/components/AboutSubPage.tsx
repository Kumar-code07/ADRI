import { PageHero } from "./ui/PageHero";
import { Container } from "./ui/Container";
import { AboutSubNav } from "./AboutSubNav";

/** Shared shell for About Us sub-pages: hero + left-rail nav + content column. */
export function AboutSubPage({
  title,
  lede,
  children,
}: {
  title: string;
  lede?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={title}
        lede={lede}
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us", href: "/about" }, { label: title }]}
      />
      <Container className="py-section">
        <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-14">
          <aside>
            <AboutSubNav />
          </aside>
          <div className="min-w-0">{children}</div>
        </div>
      </Container>
    </>
  );
}
