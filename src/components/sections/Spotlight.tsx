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
    <section
      className="bg-navy-texture py-section text-white"
      aria-labelledby="spotlight-title"
    >
      <Container>
        <SectionHeading
          eyebrow="Spotlight"
          title="Stories, research and institutional moments"
          lede="High-impact engagements — dignitary visits, MoU signings, awards and major collaborations from across ADRI."
          align="center"
          tone="light"
          id="spotlight-title"
        />

        {/*
         * Bento grid. Mobile: uniform 2-col (6 tiles → clean 3×2, no gaps).
         * Desktop: 3-col with the feature tile as a 2×2 block top-left and the
         * remaining five as 1×1 — fills a 3×3 grid exactly (4 + 5 = 9 cells),
         * so there are no vacant cells.
         */}
        <div className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:auto-rows-[248px]">
          {SPOTLIGHT.map((item, i) => {
            const isFeature = i === 0;
            const isLast = i === SPOTLIGHT.length - 1;
            return (
              <Reveal
                key={item.title}
                delay={i * 70}
                className={cn(
                  // Feature: full-width on mobile, 2×2 block on desktop.
                  isFeature && "col-span-2 lg:row-span-2",
                  // Last tile closes the mobile grid full-width so 6 tiles tile
                  // evenly (no trailing gap); it's a normal 1×1 on desktop.
                  isLast && "col-span-2 lg:col-span-1",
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
                    sizes={isFeature ? "(max-width: 1024px) 100vw, 45vw" : "(max-width: 1024px) 50vw, 22vw"}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent" />
                  <div className="relative p-5">
                    <h3
                      className={cn(
                        "font-serif font-semibold text-white",
                        isFeature ? "text-lg lg:text-3xl" : "text-lg",
                      )}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 max-w-md text-sm text-navy-100/85 transition-all duration-300",
                        // Hidden by default, expands on hover; the feature tile
                        // keeps it always-visible once it's the large 2×2 block.
                        "max-h-0 overflow-hidden opacity-0 group-hover:max-h-28 group-hover:opacity-100",
                        isFeature && "lg:max-h-28 lg:opacity-100",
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
            );
          })}
        </div>
      </Container>
    </section>
  );
}
