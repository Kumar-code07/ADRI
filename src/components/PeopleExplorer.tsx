"use client";

import { useState } from "react";
import { PEOPLE, PEOPLE_GROUPS } from "@/lib/content";
import { PersonCard } from "./cards/PersonCard";
import { Reveal } from "./ui/Reveal";
import { cn } from "@/lib/utils";

/** People index filtered by group (Academic / Administrative / Students / Alumni). */
export function PeopleExplorer({ initialGroup = "" }: { initialGroup?: string }) {
  const valid = PEOPLE_GROUPS.includes(initialGroup as never) ? initialGroup : "";
  const [group, setGroup] = useState<string>(valid);
  const results = group ? PEOPLE.filter((p) => p.group === group) : PEOPLE;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {["", ...PEOPLE_GROUPS].map((g) => (
          <button
            key={g || "all"}
            type="button"
            onClick={() => setGroup(g)}
            aria-pressed={group === g}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              group === g
                ? "border-forest bg-forest text-white"
                : "border-line bg-white text-ink/75 hover:border-forest/40 hover:text-forest"
            )}
          >
            {g || "All"}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {results.map((person, i) => (
          <Reveal key={person.id} delay={Math.min(i, 6) * 60}>
            <PersonCard person={person} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
