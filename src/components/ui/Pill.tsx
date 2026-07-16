import { cn } from "@/lib/utils";

type Tone = "forest" | "navy" | "neutral" | "crimson";

const tones: Record<Tone, string> = {
  forest: "bg-forest-50 text-forest-800",
  navy: "bg-navy-50 text-navy",
  neutral: "bg-ivory-deep text-slate",
  crimson: "bg-crimson/10 text-crimson-700",
};

/** Small category / type label. */
export function Pill({
  children,
  tone = "forest",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.08em]",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
