import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { UPCOMING_EVENTS } from "@/lib/events";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

export function Events() {
  return (
    <section className="py-section" aria-labelledby="events-title">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Events / News"
            title="Upcoming at ADRI"
            lede="Conferences, workshops, seminars and training programmes."
            id="events-title"
          />
          <Button href="/events" variant="secondary" withArrow className="shrink-0">
            View all events
          </Button>
        </div>

        <ul className="mt-10 divide-y divide-line border-y border-line">
          {UPCOMING_EVENTS.map((event, i) => (
            <li key={event.slug}>
              <Reveal delay={i * 60}>
                <Link
                  href={`/events/${event.slug}`}
                  className="group flex items-center gap-5 py-5 transition-colors sm:gap-8"
                >
                  {/* Date block */}
                  <div className="flex w-16 shrink-0 flex-col items-center rounded-xl border border-line bg-white py-2 text-center transition-colors group-hover:border-forest/40 sm:w-20">
                    <span className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
                      {event.day}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.1em] text-forest">
                      {event.month}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-lg font-semibold text-navy transition-colors group-hover:text-forest sm:text-xl">
                      {event.title}
                    </h3>
                    <p className="mt-1 truncate text-sm text-slate">{event.meta}</p>
                  </div>

                  <span className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-forest sm:flex">
                    Event details
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-slate group-hover:text-forest sm:hidden" aria-hidden />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
