import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import type { Publication } from "@/lib/knowledge-repository";
import { Pill } from "../ui/Pill";

export function PublicationCard({ pub }: { pub: Publication }) {
  return (
    <Link
      href={`/knowledge-repository/publications/${pub.id}`}
      className="group flex h-full flex-col rounded-card border border-line bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:border-forest/30 hover:shadow-card-hover"
    >
      <div className="flex items-center justify-between gap-3">
        <Pill tone="forest">{pub.type}</Pill>
        <span className="text-sm font-medium text-slate">{pub.year}</span>
      </div>
      <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-navy">
        {pub.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{pub.abstract}</p>
      <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
        <span className="flex items-center gap-1.5 text-xs text-slate">
          <FileText className="h-3.5 w-3.5" aria-hidden />
          {pub.authors}
        </span>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-forest">
          Read
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
