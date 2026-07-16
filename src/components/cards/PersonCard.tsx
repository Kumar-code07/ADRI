import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Person } from "@/lib/content";
import { getInitials } from "@/lib/format";

export function PersonCard({ person }: { person: Person }) {
  return (
    <Link
      href={`/people/${person.id}`}
      className="group flex flex-col rounded-card border border-line bg-white p-6 text-center shadow-card transition-all hover:-translate-y-1 hover:border-forest/30 hover:shadow-card-hover"
    >
      {/* Portrait placeholder — real headshots supplied later, with consent (BR-10). */}
      <span
        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-navy-texture font-serif text-2xl font-semibold text-white"
        aria-hidden
      >
        {getInitials(person.name)}
      </span>
      <h3 className="mt-4 font-serif text-lg font-semibold text-navy">{person.name}</h3>
      <p className="mt-0.5 text-sm font-medium text-forest">{person.role}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">{person.bio}</p>
      <span className="mt-4 inline-flex items-center justify-center gap-1 text-sm font-semibold text-navy group-hover:text-forest">
        View profile
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
      </span>
    </Link>
  );
}
