"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

const POPULAR = [
  { label: "Publications", href: "/knowledge-repository/publications" },
  { label: "Policy briefs", href: "/knowledge-repository/policy-briefs" },
  { label: "Events", href: "/events" },
  { label: "People", href: "/people" },
  { label: "Verify certificate", href: "/verify-certificate" },
  { label: "Work with us", href: "/contact#work-with-us" },
];

/**
 * Site-wide expandable search (Additional Enhancement #1). Front-end mock:
 * captures intent and routes to a results page; wiring to a search index is a
 * later phase.
 */
export function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    return () => {
      document.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open, onClose]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[70]",
        open ? "pointer-events-auto" : "pointer-events-none invisible"
      )}
      aria-hidden={!open}
    >
      <div
        className={cn(
          "absolute inset-0 bg-navy-950/60 backdrop-blur-sm transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0"
        )}
        onClick={onClose}
      />
      <div
        className={cn(
          "absolute inset-x-0 top-0 bg-ivory shadow-2xl transition-transform duration-300 ease-out-expo",
          open ? "translate-y-0" : "-translate-y-full"
        )}
        role="dialog"
        aria-label="Search ADRI"
      >
        <div className="mx-auto max-w-3xl px-5 py-8 sm:py-12">
          <div className="flex items-center justify-between">
            <span className="eyebrow">
              <span className="h-px w-6 bg-current opacity-60" aria-hidden />
              Search ADRI
            </span>
            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full text-slate hover:bg-navy-50 hover:text-navy"
              aria-label="Close search"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form
            action="/search"
            className="mt-5 flex items-center gap-3 border-b-2 border-navy/20 pb-3 focus-within:border-forest"
          >
            <Search className="h-6 w-6 shrink-0 text-slate" aria-hidden />
            <input
              ref={inputRef}
              type="search"
              name="q"
              placeholder="Search publications, events, centres, reports…"
              className="w-full bg-transparent text-lg text-ink placeholder:text-slate-light focus:outline-none"
              aria-label="Search query"
            />
          </form>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate">
              Popular searches
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {POPULAR.map((p) => (
                <Link
                  key={p.label}
                  href={p.href}
                  onClick={onClose}
                  className="rounded-full border border-line bg-white px-4 py-2 text-sm text-ink/80 transition-colors hover:border-forest/40 hover:text-forest"
                >
                  {p.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
