import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Download, Share2, Calendar, User } from "lucide-react";
import { PUBLICATIONS } from "@/lib/knowledge-repository";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Pill } from "@/components/ui/Pill";
import { PublicationCard } from "@/components/cards/PublicationCard";

export function generateStaticParams() {
  return PUBLICATIONS.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const pub = PUBLICATIONS.find((p) => p.id === params.id);
  if (!pub) return { title: "Publication" };
  return { title: pub.title, description: pub.abstract };
}

export default function PublicationDetail({ params }: { params: { id: string } }) {
  const pub = PUBLICATIONS.find((p) => p.id === params.id);
  if (!pub) notFound();

  const related = PUBLICATIONS.filter(
    (p) => p.id !== pub.id && p.theme === pub.theme
  ).slice(0, 3);

  return (
    <>
      <section className="bg-navy-texture text-white">
        <Container className="pb-14 pt-12 lg:pt-16">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Knowledge Repository", href: "/knowledge-repository" },
              { label: "Publications", href: "/knowledge-repository/publications" },
              { label: pub.type },
            ]}
            tone="light"
            className="mb-8"
          />
          <div className="flex flex-wrap items-center gap-3">
            <Pill tone="forest">{pub.type}</Pill>
            <span className="text-sm text-navy-100/80">{pub.theme}</span>
          </div>
          <h1 className="mt-4 max-w-4xl text-display-md text-white">{pub.title}</h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-navy-100/85">
            <span className="flex items-center gap-2">
              <User className="h-4 w-4 text-forest-100" aria-hidden />
              {pub.authors}
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-forest-100" aria-hidden />
              {pub.year}
            </span>
          </div>
        </Container>
      </section>

      <Container className="py-section">
        <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
          <article className="max-w-prose">
            <h2 className="text-heading">Abstract</h2>
            <p className="mt-4 leading-relaxed text-slate">{pub.abstract}</p>
            <p className="mt-4 leading-relaxed text-slate">
              This is a sample publication record for the front-end mock phase. The full document,
              citation and downloadable PDF will be linked here from ADRI&apos;s authoritative
              records.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white opacity-90">
                <Download className="h-4 w-4" aria-hidden />
                Download PDF (sample)
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-navy">
                <Share2 className="h-4 w-4" aria-hidden />
                Share
              </span>
            </div>

            <Link
              href="/knowledge-repository/publications"
              className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-forest"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Back to Publications
            </Link>
          </article>

          <aside>
            <div className="rounded-card border border-line bg-white p-6 shadow-card">
              <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate">
                Citation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink">
                {pub.authors} ({pub.year}). <em>{pub.title}</em>. Asian Development Research
                Institute.
              </p>
            </div>
          </aside>
        </div>

        {related.length > 0 ? (
          <div className="mt-16 border-t border-line pt-12">
            <h2 className="text-heading">Related in {pub.theme}</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <PublicationCard key={r.id} pub={r} />
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </>
  );
}
