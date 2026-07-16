import Image from "next/image";
import Link from "next/link";
import { GALLERY } from "@/lib/content";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { cn } from "@/lib/utils";

export function Glimpses() {
  return (
    <section
      className="border-t border-line bg-ivory-deep/50 py-section"
      aria-labelledby="glimpses-title"
    >
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">
              <span className="h-px w-6 bg-current opacity-60" aria-hidden />
              Stories from the field
            </span>
            <h2 id="glimpses-title" className="mt-3 text-display-md">
              Glimpses from ADRI
            </h2>
            <p className="mt-2 text-sm text-slate">
              Research · Fieldwork · Events · Community
            </p>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-800"
          >
            View gallery →
          </Link>
        </div>

        {/* Mosaic: one large feature tile + smaller tiles */}
        <div className="mt-10 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[200px] lg:grid-cols-4">
          {GALLERY.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 60}
              className={cn(i === 0 && "col-span-2 row-span-2")}
            >
              <figure className="group relative h-full overflow-hidden rounded-card">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent opacity-90" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4">
                  <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-sm">
                    {item.category}
                  </span>
                  <p
                    className={cn(
                      "mt-2 font-serif font-semibold text-white",
                      i === 0 ? "text-xl" : "text-sm",
                    )}
                  >
                    {item.title}
                  </p>
                  <p className="text-xs text-navy-100/80">{item.meta}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
