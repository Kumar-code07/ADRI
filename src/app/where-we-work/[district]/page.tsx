import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, Target, ClipboardList } from "lucide-react";
import { DISTRICTS, DISTRICTS_BY_ID } from "@/lib/districts";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Pill } from "@/components/ui/Pill";
import { DistrictMiniMap } from "@/components/DistrictMiniMap";

export function generateStaticParams() {
  return DISTRICTS.map((d) => ({ district: d.id }));
}

export function generateMetadata({ params }: { params: { district: string } }): Metadata {
  const d = DISTRICTS_BY_ID[params.district];
  if (!d) return { title: "District" };
  return {
    title: `${d.name} — Where We Work`,
    description: d.description,
  };
}

export default function DistrictPage({ params }: { params: { district: string } }) {
  const district = DISTRICTS_BY_ID[params.district];
  if (!district) notFound();

  return (
    <>
      <section className="bg-navy-texture text-white">
        <Container className="pb-14 pt-12 lg:pt-16">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Where We Work", href: "/where-we-work" },
              { label: district.name },
            ]}
            tone="light"
            className="mb-8"
          />
          <span className="eyebrow text-forest-100">
            <MapPin className="h-4 w-4" aria-hidden />
            District · Bihar
          </span>
          <h1 className="mt-3 text-display-lg text-white">{district.name}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-navy-100/85">
            {district.description}
          </p>
        </Container>
      </section>

      <Container className="py-section">
        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="space-y-10">
            <section>
              <h2 className="flex items-center gap-2 text-heading">
                <Target className="h-5 w-5 text-forest" aria-hidden />
                Research focus
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {district.focusAreas.map((f) => (
                  <Pill key={f} tone="forest">{f}</Pill>
                ))}
              </div>
            </section>

            <section>
              <h2 className="flex items-center gap-2 text-heading">
                <ClipboardList className="h-5 w-5 text-forest" aria-hidden />
                Programmes
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {district.programmes.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-3 rounded-card border border-line bg-white p-4 text-sm text-ink/85 shadow-card"
                  >
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </section>

            <p className="rounded-card border border-line bg-ivory-deep/50 p-5 text-sm text-slate">
              District engagement details shown here are sample content for the mock phase. Verified
              project data will be supplied from ADRI&apos;s records.
            </p>

            <Link
              href="/where-we-work"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-forest"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Back to the map
            </Link>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-card border border-line bg-white p-5 shadow-card">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate">
                {district.name} in Bihar
              </p>
              <DistrictMiniMap activeId={district.id} />
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
