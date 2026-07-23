import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Landmark, Mic2, BookMarked } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Archive",
  description:
    "ADRI's institutional and research archive — including the ADRI Society, the Shaibal Gupta Memorial Lecture, and legacy programmes (IGC, SRC Patna, SRC Ranchi).",
};

// Moved to the Knowledge Repository / Archive per the approved site map.
const ARCHIVE_ITEMS = [
  {
    title: "ADRI Society",
    desc: "The founding Society and its objectives, office bearers and history.",
    href: "/knowledge-repository/archive/society",
    icon: Landmark,
  },
  {
    title: "Shaibal Gupta Memorial Lecture",
    desc: "The annual lecture in memory of ADRI's founder Member Secretary.",
    href: "/knowledge-repository/archive/shaibal-gupta-memorial-lecture",
    icon: Mic2,
  },
];

const LEGACY = [
  { title: "IGC — International Growth Centre", note: "Legacy programme archive" },
  { title: "SRC Patna", note: "State Resource Centre, Patna — archive" },
  { title: "SRC Ranchi", note: "State Resource Centre, Ranchi — archive" },
];

export default function ArchivePage() {
  return (
    <>
      <PageHero
        eyebrow="Knowledge Repository"
        title="Archive"
        lede="Institutional and research records preserved for reference — including the ADRI Society, the Shaibal Gupta Memorial Lecture, and legacy programmes."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Knowledge Repository", href: "/knowledge-repository" },
          { label: "Archive" },
        ]}
      />
      <Container className="py-section">
        <div className="grid gap-4 sm:grid-cols-2">
          {ARCHIVE_ITEMS.map((item, i) => (
            <Reveal key={item.href} delay={i * 60}>
              <Link
                href={item.href}
                className="group flex h-full items-center gap-4 rounded-card border border-line bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:border-forest/30 hover:shadow-card-hover"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy transition-colors group-hover:bg-forest group-hover:text-white">
                  <item.icon className="h-6 w-6" aria-hidden />
                </span>
                <span className="flex-1">
                  <span className="block font-serif text-lg font-semibold text-navy">{item.title}</span>
                  <span className="block text-sm text-slate">{item.desc}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-forest" aria-hidden />
              </Link>
            </Reveal>
          ))}
        </div>

        <h2 className="mt-14 text-heading">Legacy programmes</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {LEGACY.map((l) => (
            <li key={l.title} className="rounded-card border border-line bg-white p-5 shadow-card">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-forest-50 text-forest">
                <BookMarked className="h-5 w-5" aria-hidden />
              </span>
              <p className="mt-3 font-serif text-base font-semibold text-navy">{l.title}</p>
              <p className="mt-1 text-sm text-slate">{l.note}</p>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
