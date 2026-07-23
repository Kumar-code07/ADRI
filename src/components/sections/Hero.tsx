"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { HERO_SLIDES } from "@/lib/content";
import { cn } from "@/lib/utils";

const INTERVAL = 6500;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback((next: number) => {
    setIndex((next + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return;
    timer.current = setInterval(
      () => setIndex((i) => (i + 1) % HERO_SLIDES.length),
      INTERVAL,
    );
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [playing]);

  const slide = HERO_SLIDES[index];

  return (
    <section
      className="relative isolate overflow-hidden bg-navy"
      aria-label="Featured highlights"
    >
      {/* Slides */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((s, i) => (
          <div
            key={s.image}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000 ease-out",
              i === index ? "opacity-100" : "opacity-0",
            )}
            aria-hidden={i !== index}
          >
            <Image
              src={s.image}
              alt={s.imageAlt}
              fill
              priority={i === 0}
              sizes="100vw"
              className={cn(
                "object-cover object-center transition-transform duration-[7000ms] ease-out",
                i === index ? "scale-105" : "scale-100",
              )}
            />
          </div>
        ))}
        {/* Legibility scrim — strong on the left where the copy sits. */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/78 to-navy-950/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-navy-950/25" />
      </div>

      <div className="relative mx-auto flex min-h-[clamp(560px,84vh,820px)] max-w-content flex-col justify-end px-5 pb-14 pt-28 sm:px-8 lg:px-10 lg:pb-20 lg:pt-36">
        <div className="max-w-3xl">
          <span
            key={`eyebrow-${index}`}
            className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-eyebrow font-semibold uppercase text-white backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden />
            {slide.eyebrow}
          </span>

          <h1
            key={`title-${index}`}
            className="mt-5 animate-fade-up text-display-lg text-white"
          >
            {slide.title}
          </h1>

          <p
            key={`desc-${index}`}
            className="mt-5 max-w-2xl animate-fade-up text-lg leading-relaxed text-navy-100/90"
          >
            {slide.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={slide.ctaHref}
              className="group inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-[0.95rem] font-semibold text-white shadow-lg transition-all hover:bg-forest-600 hover:shadow-xl"
            >
              {slide.ctaLabel}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
            <Link
              href="/#knowledge-repository"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-[0.95rem] font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/15"
            >
              Explore research
            </Link>
          </div>
        </div>

        {/* Controls + stat callout */}
        <div className="mt-12 flex flex-col gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/90 transition-colors hover:bg-white/15"
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            >
              {playing ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </button>
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Choose slide"
            >
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.image}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Slide ${i + 1}: ${s.eyebrow}`}
                  onClick={() => go(i)}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    i === index
                      ? "w-8 bg-white"
                      : "w-3 bg-white/40 hover:bg-white/70",
                  )}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-8 text-white">
            <div>
              <p className="font-serif text-3xl font-semibold leading-none">
                35+
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.12em] text-navy-100/70">
                Years of service
              </p>
            </div>
            <div className="h-10 w-px bg-white/20" aria-hidden />
            {/* <div>
              <p className="font-serif text-3xl font-semibold leading-none">38</p>
              <p className="mt-1 text-xs uppercase tracking-[0.12em] text-navy-100/70">
                Districts of Bihar
              </p>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
