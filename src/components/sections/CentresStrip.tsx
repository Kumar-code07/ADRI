import Link from "next/link";
import { CENTRES } from "@/lib/content";
import { Container } from "../ui/Container";

export function CentresStrip() {
  return (
    <section className="border-y border-line bg-ivory-deep/60" aria-label="ADRI research centres">
      <Container className="py-10 lg:py-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="shrink-0">
            <span className="eyebrow">Our Centres</span>
            <p className="mt-1 max-w-xs text-sm text-slate">
              Specialised research centres across development, environment and public policy.
            </p>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {CENTRES.map((c) => (
              <Link
                key={c.code}
                href={c.href}
                className="flex h-full flex-col items-center justify-center gap-2 rounded-card border border-line bg-white px-3 py-4 text-center transition-all hover:-translate-y-0.5 hover:border-forest/40 hover:shadow-card"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-50 text-xs font-bold text-navy">
                  {c.code}
                </span>
                <span className="text-sm font-medium text-ink">{c.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
