"use client";

import { useMemo, useState } from "react";
import { PUBLICATIONS } from "@/lib/knowledge-repository";
import { FilterBar, type FilterGroup } from "./ui/FilterBar";
import { PublicationCard } from "./cards/PublicationCard";
import { Reveal } from "./ui/Reveal";

const TYPES = ["Policy Brief", "Research Report", "Research Paper", "Book", "Monograph", "Newsletter"];
const THEMES = ["Health Systems", "Climate & Environment", "Governance", "Livelihoods", "Agriculture", "Education"];
const YEARS = Array.from(new Set(PUBLICATIONS.map((p) => String(p.year)))).sort((a, b) => Number(b) - Number(a));

const GROUPS: FilterGroup[] = [
  { name: "type", label: "Type", options: TYPES },
  { name: "theme", label: "Theme", options: THEMES },
  { name: "year", label: "Year", options: YEARS },
];

/** Filterable publications grid — matches the mockup's filter-button pattern. */
export function PublicationsExplorer() {
  const [active, setActive] = useState<Record<string, string>>({});

  const results = useMemo(() => {
    return PUBLICATIONS.filter((p) => {
      if (active.type && p.type !== active.type) return false;
      if (active.theme && p.theme !== active.theme) return false;
      if (active.year && String(p.year) !== active.year) return false;
      return true;
    });
  }, [active]);

  return (
    <div>
      <FilterBar
        groups={GROUPS}
        active={active}
        onChange={(name, value) => setActive((a) => ({ ...a, [name]: value }))}
      />

      <p className="mt-6 text-sm text-slate" aria-live="polite">
        Showing <span className="font-semibold text-ink">{results.length}</span> of {PUBLICATIONS.length} publications
      </p>

      {results.length > 0 ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((pub, i) => (
            <Reveal key={pub.id} delay={Math.min(i, 6) * 50}>
              <PublicationCard pub={pub} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-card border border-dashed border-line bg-white/60 p-12 text-center">
          <p className="font-serif text-lg text-navy">No publications match these filters.</p>
          <button
            type="button"
            onClick={() => setActive({})}
            className="mt-3 text-sm font-semibold text-forest hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
