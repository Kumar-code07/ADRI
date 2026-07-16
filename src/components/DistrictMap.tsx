"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { BIHAR_MAP_VIEWBOX, BIHAR_DISTRICT_PATHS } from "@/lib/biharMapPaths";
import { DISTRICTS_BY_ID } from "@/lib/districts";
import { cn } from "@/lib/utils";

/**
 * Signature interactive Bihar map. Real district boundaries (Census 2011).
 * Desktop: hover to preview, click to pin. Mobile: tap a path or use the
 * district list fallback below the map (hover doesn't apply on touch).
 */
export function DistrictMap() {
  const [selected, setSelected] = useState<string>("patna");
  const [hovered, setHovered] = useState<string | null>(null);

  const active = hovered ?? selected;
  const info = DISTRICTS_BY_ID[active];

  const sortedPaths = useMemo(
    () => [...BIHAR_DISTRICT_PATHS].sort((a, b) => a.name.localeCompare(b.name)),
    []
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-stretch">
      {/* Map panel */}
      <div className="relative overflow-hidden rounded-card border border-white/10 bg-navy-texture p-4 shadow-card sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest-100">
            <MapPin className="h-4 w-4" aria-hidden />
            Bihar District Map
          </span>
          <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-navy-100/80">
            38 districts
          </span>
        </div>

        <svg
          viewBox={BIHAR_MAP_VIEWBOX}
          className="h-auto w-full"
          role="group"
          aria-label="Map of Bihar — select a district"
        >
          {BIHAR_DISTRICT_PATHS.map((d) => {
            const isActive = d.id === active;
            const isSelected = d.id === selected;
            return (
              <path
                key={d.id}
                d={d.d}
                role="button"
                tabIndex={0}
                aria-label={`${d.name} district`}
                aria-pressed={isSelected}
                onMouseEnter={() => setHovered(d.id)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(d.id)}
                onBlur={() => setHovered(null)}
                onClick={() => setSelected(d.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(d.id);
                  }
                }}
                className={cn(
                  "cursor-pointer outline-none transition-all duration-200",
                  isActive
                    ? "fill-forest"
                    : isSelected
                      ? "fill-forest-600"
                      : "fill-[#dfe7f0] hover:fill-forest-100"
                )}
                style={{
                  stroke: "#0b2a4a",
                  strokeWidth: 0.9,
                  strokeOpacity: 0.35,
                  vectorEffect: "non-scaling-stroke",
                  filter: isActive ? "drop-shadow(0 2px 6px rgba(0,0,0,0.35))" : undefined,
                }}
              />
            );
          })}
        </svg>

        <p className="mt-3 text-center text-xs text-navy-100/60">
          Hover to preview a district · click to keep it selected
        </p>
      </div>

      {/* Detail panel */}
      <div className="flex flex-col rounded-card border border-line bg-white p-6 shadow-card sm:p-8">
        <span className="eyebrow">Focus areas</span>
        <h3 className="mt-2 font-serif text-2xl font-semibold text-navy sm:text-3xl">
          {info?.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate">{info?.description}</p>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">
            Research focus
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {info?.focusAreas.map((f) => (
              <span
                key={f}
                className="rounded-full bg-forest-50 px-3 py-1 text-xs font-medium text-forest-800"
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">
            Programmes
          </p>
          <ul className="mt-3 space-y-2">
            {info?.programmes.map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm text-ink/80">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <Link
          href={`/where-we-work/${info?.id}`}
          className="group mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-forest hover:text-forest-800"
        >
          Explore {info?.name}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </Link>
      </div>

      {/* Mobile / accessibility fallback: full district list */}
      <details className="lg:col-span-2 lg:hidden">
        <summary className="cursor-pointer rounded-card border border-line bg-white px-5 py-3 text-sm font-semibold text-navy">
          Browse all 38 districts
        </summary>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {sortedPaths.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelected(d.id)}
              className={cn(
                "rounded-lg border px-3 py-2 text-left text-sm transition-colors",
                selected === d.id
                  ? "border-forest bg-forest-50 text-forest-800"
                  : "border-line bg-white text-ink/80 hover:border-forest/40"
              )}
              aria-pressed={selected === d.id}
            >
              {d.name}
            </button>
          ))}
        </div>
      </details>
    </div>
  );
}
