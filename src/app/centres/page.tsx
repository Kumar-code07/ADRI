import type { Metadata } from "next";
import { CENTRES_DETAIL } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Centres",
  description:
    "ADRI's specialised research centres — ADRI Patna, CHP, CSEC, EIACP, CEPPF and JSS Patna.",
};

export default function CentresPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Centres"
        title="Specialised research centres"
        lede="ADRI's work is delivered through specialised centres, each focused on a distinct area of development research and practice."
        crumbs={[{ label: "Home", href: "/" }, { label: "Centres" }]}
      />
      <Container className="py-section">
        <div className="grid gap-5 sm:grid-cols-2">
          {CENTRES_DETAIL.map((centre, i) => (
            <Reveal key={centre.id} delay={i * 60}>
              <article
                id={centre.id}
                className="flex h-full scroll-mt-24 items-start gap-5 rounded-card border border-line bg-white p-6 shadow-card"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-navy-texture text-sm font-bold text-white">
                  {centre.code}
                </span>
                <div>
                  <h2 className="font-serif text-xl font-semibold text-navy">{centre.name}</h2>
                  <p className="mt-0.5 text-sm font-medium text-forest">{centre.fullName}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{centre.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 rounded-card border border-line bg-ivory-deep/50 p-5 text-sm text-slate">
          Individual centre microsites are maintained separately and are out of scope for this
          redesign phase — they are summarised and linked from here.
        </p>
      </Container>
    </>
  );
}
