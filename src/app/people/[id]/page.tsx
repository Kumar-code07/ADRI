import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, BookOpen } from "lucide-react";
import { PEOPLE } from "@/lib/content";
import { PUBLICATIONS } from "@/lib/knowledge-repository";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Pill } from "@/components/ui/Pill";
import { getInitials } from "@/lib/format";

export function generateStaticParams() {
  return PEOPLE.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const person = PEOPLE.find((p) => p.id === params.id);
  if (!person) return { title: "Profile" };
  return {
    title: person.name,
    description: `${person.name} — ${person.role} at ADRI. ${person.bio}`,
  };
}

export default function ProfilePage({ params }: { params: { id: string } }) {
  const person = PEOPLE.find((p) => p.id === params.id);
  if (!person) notFound();

  // Surface this researcher's sample publications by matching their name.
  const surname = person.name.replace(/^Dr\.?\s+/i, "");
  const relatedPubs = PUBLICATIONS.filter((p) => p.authors.includes(surname)).slice(0, 4);

  return (
    <>
      <section className="bg-navy-texture text-white">
        <Container className="pb-14 pt-12 lg:pt-16">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "People", href: "/people" },
              { label: person.name },
            ]}
            tone="light"
            className="mb-8"
          />
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <span
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 font-serif text-3xl font-semibold text-white"
              aria-hidden
            >
              {getInitials(person.name)}
            </span>
            <div>
              <span className="eyebrow text-forest-100">Researcher Profile</span>
              <h1 className="mt-2 text-display-md text-white">{person.name}</h1>
              <p className="mt-2 text-lg text-navy-100/90">{person.role}</p>
              <p className="mt-1 text-navy-100/75">{person.bio}</p>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-section">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          {/* Main */}
          <div className="space-y-10">
            <section>
              <h2 className="text-heading">Research</h2>
              <p className="mt-3 max-w-prose leading-relaxed text-slate">
                {person.name} leads and contributes to ADRI research on {person.area.toLowerCase()},
                combining rigorous field evidence with policy engagement. Current projects, selected
                publications, policy briefs and public engagement will be listed here as profile data
                is finalised.
              </p>
            </section>

            {relatedPubs.length > 0 ? (
              <section>
                <h2 className="text-heading">Selected publications</h2>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {relatedPubs.map((pub) => (
                    <li key={pub.id}>
                      <Link
                        href={`/knowledge-repository/publications/${pub.id}`}
                        className="group flex items-start gap-4 py-4"
                      >
                        <BookOpen className="mt-1 h-4 w-4 shrink-0 text-forest" aria-hidden />
                        <span>
                          <span className="font-medium text-navy group-hover:text-forest">
                            {pub.title}
                          </span>
                          <span className="mt-0.5 block text-sm text-slate">
                            {pub.type} · {pub.year}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section>
              <h2 className="text-heading">Education / CV</h2>
              <p className="mt-3 max-w-prose leading-relaxed text-slate">
                Academic background, qualifications and a downloadable CV can be added here when
                real profile data is available.
              </p>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-card border border-line bg-white p-6 shadow-card">
              <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate">
                Details
              </h2>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="text-slate">Research area</dt>
                  <dd className="mt-1">
                    <Pill tone="forest">{person.area}</Pill>
                  </dd>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden />
                  <dd>ADRI, Patna</dd>
                </div>
                <div className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden />
                  <dd>
                    <a href={`mailto:${person.email}`} className="text-forest hover:underline">
                      {person.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
            <Link
              href="/people"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-forest"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Back to People
            </Link>
          </aside>
        </div>
      </Container>
    </>
  );
}
