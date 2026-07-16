import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * ADRI lockup: real red logo emblem + wordmark. On dark backgrounds the
 * wordmark flips to white; the emblem (real brand mark) stays as-is.
 */
export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-3", className)}
      aria-label="ADRI — Asian Development Research Institute, home"
    >
      <Image
        src="/assets/adri-logo-icon.png"
        alt=""
        width={44}
        height={44}
        className="h-10 w-auto shrink-0 sm:h-11"
        priority
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-xl font-semibold tracking-tight sm:text-[1.4rem]",
            tone === "light" ? "text-white" : "text-navy"
          )}
        >
          ADRI
        </span>
        <span
          className={cn(
            "mt-0.5 hidden text-[0.62rem] font-medium uppercase tracking-[0.14em] sm:block",
            tone === "light" ? "text-navy-100/80" : "text-slate"
          )}
        >
          Asian Development Research Institute
        </span>
      </span>
    </Link>
  );
}
