"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";
import { searchSite } from "@/lib/searchIndex";
import { Pill } from "@/components/ui/Pill";

export function SearchClient() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const results = useMemo(() => searchSite(query), [query]);

  return (
    <div>
      <div className="flex items-center gap-3 border-b-2 border-navy/20 pb-3 focus-within:border-forest">
        <Search className="h-6 w-6 shrink-0 text-slate" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search publications, events, researchers, districts…"
          className="w-full bg-transparent text-lg text-ink placeholder:text-slate-light focus:outline-none"
          aria-label="Search query"
          autoFocus
        />
      </div>

      {query.trim() ? (
        <p className="mt-5 text-sm text-slate" aria-live="polite">
          <span className="font-semibold text-ink">{results.length}</span> result
          {results.length === 1 ? "" : "s"} for &ldquo;{query}&rdquo;
        </p>
      ) : (
        <p className="mt-5 text-sm text-slate">
          Start typing to search across publications, blogs, events, researchers, centres and districts.
        </p>
      )}

      <ul className="mt-6 divide-y divide-line border-t border-line">
        {results.map((doc) => (
          <li key={doc.href}>
            <Link href={doc.href} className="group flex items-center gap-4 py-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <Pill tone="neutral">{doc.kind}</Pill>
                </div>
                <p className="mt-1.5 font-serif text-lg font-semibold text-navy group-hover:text-forest">
                  {doc.title}
                </p>
                <p className="mt-0.5 truncate text-sm text-slate">{doc.text}</p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-slate transition-transform group-hover:translate-x-0.5 group-hover:text-forest" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
