"use client";

import { cn } from "@/lib/utils";

export interface FilterGroup {
  name: string;
  label: string;
  options: string[];
}

/**
 * Button-style filter bar (matches the mockup's filter pattern). Controlled by
 * the parent — reports the active value per group. "All" is implicit via the
 * empty string sentinel.
 */
export function FilterBar({
  groups,
  active,
  onChange,
  className,
}: {
  groups: FilterGroup[];
  active: Record<string, string>;
  onChange: (name: string, value: string) => void;
  className?: string;
}) {
  return (
    <div className={cn("space-y-4", className)}>
      {groups.map((group) => (
        <div key={group.name} className="flex flex-wrap items-center gap-2">
          <span className="mr-1 w-16 shrink-0 text-xs font-semibold uppercase tracking-[0.1em] text-slate">
            {group.label}
          </span>
          {["", ...group.options].map((option) => {
            const value = option;
            const isActive = (active[group.name] ?? "") === value;
            return (
              <button
                key={option || "all"}
                type="button"
                onClick={() => onChange(group.name, value)}
                aria-pressed={isActive}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                  isActive
                    ? "border-forest bg-forest text-white"
                    : "border-line bg-white text-ink/75 hover:border-forest/40 hover:text-forest"
                )}
              >
                {option || "All"}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
