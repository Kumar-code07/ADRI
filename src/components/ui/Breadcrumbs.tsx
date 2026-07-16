import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  tone = "dark",
  className,
}: {
  items: Crumb[];
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {item.href && !last ? (
                <Link
                  href={item.href}
                  className={cn(
                    "transition-colors",
                    tone === "light"
                      ? "text-navy-100/70 hover:text-white"
                      : "text-slate hover:text-forest"
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={tone === "light" ? "text-white" : "text-ink"}>
                  {item.label}
                </span>
              )}
              {!last ? (
                <ChevronRight
                  className={cn(
                    "h-3.5 w-3.5",
                    tone === "light" ? "text-navy-100/40" : "text-slate-light"
                  )}
                  aria-hidden
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
