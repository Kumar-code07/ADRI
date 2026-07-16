import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, MapPin } from "lucide-react";
import { EVENTS, getEvent } from "@/lib/events";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Pill } from "@/components/ui/Pill";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return EVENTS.map((e) => ({ slug: e.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const event = getEvent(params.slug);
  if (!event) return { title: "Event" };
  return { title: event.title, description: event.description[0] };
}

export default function EventDetail({ params }: { params: { slug: string } }) {
  const event = getEvent(params.slug);
  if (!event) notFound();

  return (
    <>
      <Container className="pt-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Events", href: "/events" },
            { label: event.title },
          ]}
          className="mb-8"
        />
      </Container>

      <Container>
        <div className="relative aspect-[16/7] overflow-hidden rounded-card">
          <Image
            src={event.image}
            alt={event.title}
            fill
            sizes="(max-width: 1240px) 100vw, 1200px"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 sm:p-10">
            <Pill tone="forest">{event.type}</Pill>
            <h1 className="mt-3 max-w-3xl font-serif text-3xl font-semibold text-white sm:text-4xl">
              {event.title}
            </h1>
          </div>
        </div>
      </Container>

      <Container className="py-section">
        <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
          <article className="max-w-prose">
            <h2 className="text-heading">About this event</h2>
            {event.description.map((para, i) => (
              <p key={i} className="mt-4 text-lg leading-relaxed text-ink/90">
                {para}
              </p>
            ))}
            <p className="mt-4 leading-relaxed text-slate">
              Full agenda, speakers and registration details are sample content for the mock phase
              and will be populated from ADRI&apos;s records.
            </p>

            <Link
              href="/events"
              className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-forest"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Back to Events
            </Link>
          </article>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-card border border-line bg-white p-6 shadow-card">
              <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate">
                Details
              </h2>
              <dl className="mt-4 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden />
                  <dd>{formatDate(event.date)}</dd>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden />
                  <dd>{event.time}</dd>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden />
                  <dd>{event.venue}</dd>
                </div>
              </dl>
              {event.upcoming ? (
                <div className="mt-6">
                  <Button href="/contact" className="w-full justify-center">
                    Register interest
                  </Button>
                </div>
              ) : null}
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
