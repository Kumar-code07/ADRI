import { Container } from "./Container";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

/**
 * Interior-page header. Navy panel with an editorial serif title, optional
 * eyebrow, lede and breadcrumb trail. Kept restrained — no hero imagery by
 * default so listing pages open calmly.
 */
export function PageHero({
  eyebrow,
  title,
  lede,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-navy-texture text-white">
      <Container className="pb-14 pt-12 lg:pb-16 lg:pt-16">
        {crumbs ? <Breadcrumbs items={crumbs} tone="light" className="mb-6" /> : null}
        {eyebrow ? (
          <span className="eyebrow text-forest-100">
            <span className="h-px w-6 bg-current opacity-60" aria-hidden />
            {eyebrow}
          </span>
        ) : null}
        <h1 className="mt-4 max-w-4xl text-display-lg text-white">{title}</h1>
        {lede ? (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-100/85">{lede}</p>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
