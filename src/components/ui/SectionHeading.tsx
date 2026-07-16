import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

/** Editorial section header: eyebrow label + serif title + optional lede. */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  tone = "dark",
  id,
  className,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  id?: string;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow ? (
        <span className={cn("eyebrow", tone === "light" && "text-forest-100")}>
          <span className="h-px w-6 bg-current opacity-60" aria-hidden />
          {eyebrow}
        </span>
      ) : null}
      <h2
        id={id}
        className={cn(
          "text-display-md",
          tone === "light" && "text-white",
          align === "center" && "max-w-3xl"
        )}
      >
        {title}
      </h2>
      {lede ? (
        <p
          className={cn(
            "max-w-prose text-subheading leading-relaxed",
            tone === "light" ? "text-navy-100/90" : "text-slate",
            align === "center" && "mx-auto"
          )}
        >
          {lede}
        </p>
      ) : null}
    </Reveal>
  );
}
