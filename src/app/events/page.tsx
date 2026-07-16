import type { Metadata } from "next";
import { EVENTS } from "@/lib/events";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { EventCard } from "@/components/cards/EventCard";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Events & News",
  description:
    "Upcoming and recent conferences, workshops, seminars and training programmes at ADRI.",
};

export default function EventsPage() {
  const upcoming = EVENTS.filter((e) => e.upcoming);
  const past = EVENTS.filter((e) => !e.upcoming);

  return (
    <>
      <PageHero
        eyebrow="Events / News"
        title="Events & News"
        lede="Conferences, workshops, seminars and training programmes — upcoming and recently held at ADRI."
        crumbs={[{ label: "Home", href: "/" }, { label: "Events" }]}
      />
      <Container className="py-section">
        <h2 className="text-heading">Upcoming</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {upcoming.map((event, i) => (
            <Reveal key={event.slug} delay={i * 60}>
              <EventCard event={event} />
            </Reveal>
          ))}
        </div>

        {past.length > 0 ? (
          <>
            <h2 className="mt-16 text-heading">Recently held</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {past.map((event, i) => (
                <Reveal key={event.slug} delay={i * 60}>
                  <EventCard event={event} />
                </Reveal>
              ))}
            </div>
          </>
        ) : null}
      </Container>
    </>
  );
}
