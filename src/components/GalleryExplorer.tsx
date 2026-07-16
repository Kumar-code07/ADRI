"use client";

import { useState } from "react";
import Image from "next/image";
import { GALLERY_PHOTOS, GALLERY_CATEGORIES } from "@/lib/gallery";
import { Reveal } from "./ui/Reveal";
import { cn } from "@/lib/utils";

export function GalleryExplorer() {
  const [cat, setCat] = useState<string>("");
  const photos = cat ? GALLERY_PHOTOS.filter((p) => p.category === cat) : GALLERY_PHOTOS;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {["", ...GALLERY_CATEGORIES].map((c) => (
          <button
            key={c || "all"}
            type="button"
            onClick={() => setCat(c)}
            aria-pressed={cat === c}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              cat === c
                ? "border-forest bg-forest text-white"
                : "border-line bg-white text-ink/75 hover:border-forest/40 hover:text-forest"
            )}
          >
            {c || "All"}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {photos.map((photo, i) => (
          <Reveal key={photo.image} delay={Math.min(i, 8) * 40}>
            <figure className="group relative aspect-[4/3] overflow-hidden rounded-card">
              <Image
                src={photo.image}
                alt={photo.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-forest-100">
                  {photo.category}
                </span>
                <p className="text-sm font-medium text-white">{photo.title}</p>
                <p className="text-xs text-navy-100/80">{photo.meta}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
