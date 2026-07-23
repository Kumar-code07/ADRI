import type { Metadata } from "next";
import { Mic2, CalendarDays } from "lucide-react";
import { MEMORIAL_LECTURE } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Shaibal Gupta Memorial Lecture — Archive",
  description:
    "ADRI's flagship annual lecture in memory of Dr. Shaibal Gupta, founder Member Secretary — featuring Abhijit Banerjee, Kaushik Basu and Pratap Bhanu Mehta.",
};

export default function ArchiveMemorialLecturePage() {
  return (
    <>
      <PageHero
        eyebrow="Archive"
        title="Shaibal Gupta Memorial Lecture"
        lede={MEMORIAL_LECTURE.intro}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Knowledge Repository", href: "/knowledge-repository" },
          { label: "Archive", href: "/knowledge-repository/archive" },
          { label: "Memorial Lecture" },
        ]}
      />
      <Container className="py-section">
        <div className="rounded-card border border-line bg-white p-6 shadow-card sm:p-8">
          <h2 className="font-serif text-xl font-semibold text-navy">In memory of Dr. Shaibal Gupta</h2>
          <p className="mt-3 max-w-prose leading-relaxed text-slate">{MEMORIAL_LECTURE.bio}</p>
        </div>

        <h2 className="mt-12 text-heading">Lectures</h2>
        <ol className="mt-6 space-y-4">
          {MEMORIAL_LECTURE.lectures.map((l) => (
            <li
              key={l.year}
              className="flex flex-col gap-4 rounded-card border border-line bg-white p-6 shadow-card sm:flex-row sm:items-center"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-forest-50 text-forest">
                <Mic2 className="h-6 w-6" aria-hidden />
              </span>
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-forest">
                  {l.number} Memorial Lecture
                </p>
                <p className="mt-1 font-serif text-xl font-semibold text-navy">{l.speaker}</p>
                <p className="mt-1 text-sm text-slate">{l.affiliation}</p>
              </div>
              <span className="flex items-center gap-2 rounded-full bg-navy-50 px-4 py-2 text-sm font-medium text-navy">
                <CalendarDays className="h-4 w-4 text-forest" aria-hidden />
                {l.date}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-8 rounded-card border border-line bg-ivory-deep/50 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate">Related event</p>
          <p className="mt-1 font-serif text-lg font-semibold text-navy">
            {MEMORIAL_LECTURE.legacyEvent.title}
          </p>
          <p className="text-sm text-slate">{MEMORIAL_LECTURE.legacyEvent.date}</p>
        </div>
      </Container>
    </>
  );
}
