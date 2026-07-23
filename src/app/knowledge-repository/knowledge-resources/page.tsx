import type { Metadata } from "next";
import { BookOpen, Database, Presentation, Newspaper } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Knowledge Resources",
  description:
    "Books, datasets, toolkits and newsletters from ADRI — practical resources for researchers, students and practitioners.",
};

const RESOURCES = [
  {
    icon: BookOpen,
    title: "Books & Monographs",
    desc: "Long-form scholarship on Bihar's economy, society and development.",
  },
  {
    icon: Database,
    title: "Data Repository",
    desc: "Survey datasets and indicators from ADRI's field studies (available on request).",
  },
  {
    icon: Presentation,
    title: "Toolkits & Training Material",
    desc: "Methods guides, training modules and capacity-building resources.",
  },
  {
    icon: Newspaper,
    title: "Newsletters",
    desc: "ADRI's quarterly newsletter — research highlights and institutional updates.",
  },
];

export default function KnowledgeResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Knowledge Repository"
        title="Knowledge Resources"
        lede="Books, datasets, toolkits and newsletters — practical resources for researchers, students and practitioners."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Knowledge Repository", href: "/knowledge-repository" },
          { label: "Knowledge Resources" },
        ]}
      />
      <Container className="py-section">
        <div className="grid gap-5 sm:grid-cols-2">
          {RESOURCES.map((r, i) => (
            <Reveal key={r.title} delay={i * 60}>
              <div className="flex h-full items-start gap-4 rounded-card border border-line bg-white p-6 shadow-card">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest">
                  <r.icon className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <h2 className="font-serif text-lg font-semibold text-navy">{r.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate">{r.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 rounded-card border border-line bg-ivory-deep/50 p-5 text-sm text-slate">
          Resource listings are sample content for the mock phase; downloadable files and datasets
          will be linked from ADRI&apos;s records.
        </p>
      </Container>
    </>
  );
}
