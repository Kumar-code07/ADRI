import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SPOTLIGHT } from "@/lib/content";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { cn } from "@/lib/utils";

export function Spotlight() {
  return (
    <section className="bg-navy-texture py-section text-white" aria-labelledby="spotlight-title">
      <Container>
        <SectionHeading
          eyebrow="Spotlight"
          title="Stories, research and institutional moments"
          lede="High-impact engagements — dignitary visits, MoU signings, awards and major collaborations from across ADRI."
          align="center"
          tone="light"
          id="spotlight-title"
        />

        <div className="mt-12 grid auto-rows-[220px] grid-cols-2 gap-4 lg:grid-cols-4">
          {SPOTLIGHT.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 70}
              // First and fourth tiles span larger for an editorial wall rhythm.
              className={cn(
                i === 0 && "col-span-2 row-span-2",
                i === 3 && "lg:row-span-2"
              )}
            >
              <Link
                href={item.href}
                className="group relative flex h-full flex-col justify-end overflow-hidden rounded-card"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
                <div className="relative p-5">
                  <h3 className={cn("font-serif font-semibold text-white", i === 0 ? "text-2xl" : "text-lg")}>
                    {item.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 text-sm text-navy-100/85 transition-all duration-300",
                      i === 0 ? "max-h-24 opacity-100" : "max-h-0 overflow-hidden opacity-0 group-hover:max-h-24 group-hover:opacity-100"
                    )}
                  >
                    {item.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-forest-100">
                    {item.cta}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
