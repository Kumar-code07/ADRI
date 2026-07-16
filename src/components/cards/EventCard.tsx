import Link from "next/link";
import Image from "next/image";
import { Clock, MapPin } from "lucide-react";
import type { EventItem } from "@/lib/events";
import { Pill } from "../ui/Pill";

export function EventCard({ event }: { event: EventItem }) {
  return (
    <Link
      href={`/events/${event.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-card transition-all hover:-translate-y-1 hover:border-forest/30 hover:shadow-card-hover"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={event.image}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex w-14 flex-col items-center rounded-xl bg-white/95 py-1.5 text-center shadow-sm backdrop-blur-sm">
          <span className="font-serif text-xl font-semibold leading-none text-navy">
            {event.day}
          </span>
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-forest">
            {event.month}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <Pill tone="forest" className="w-fit">{event.type}</Pill>
        <h3 className="mt-3 font-serif text-lg font-semibold leading-snug text-navy group-hover:text-forest">
          {event.title}
        </h3>
        <div className="mt-4 space-y-1.5 text-sm text-slate">
          <p className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 shrink-0 text-forest" aria-hidden />
            {event.time}
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-forest" aria-hidden />
            {event.venue}
          </p>
        </div>
      </div>
    </Link>
  );
}
