"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ABOUT_SUBNAV } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Left-rail navigation shared across the About Us section (academic-site pattern). */
export function AboutSubNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="About Us sections" className="lg:sticky lg:top-28">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate">About Us</p>
      <ul className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
        {ABOUT_SUBNAV.map((item) => {
          // Anchor links (/about#…) are only "active" on the overview page.
          const target = item.href.split("#")[0];
          const active = pathname === target && !item.href.includes("#");
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "block whitespace-nowrap rounded-lg px-3.5 py-2 text-sm transition-colors lg:whitespace-normal",
                  active
                    ? "bg-forest-50 font-semibold text-forest-800"
                    : "text-ink/75 hover:bg-ivory-deep hover:text-forest"
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
