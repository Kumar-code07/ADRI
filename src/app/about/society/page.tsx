import type { Metadata } from "next";
import { Check } from "lucide-react";
import { ADRI_SOCIETY } from "@/lib/content";
import { AboutSubPage } from "@/components/AboutSubPage";
import { getInitials } from "@/lib/format";

export const metadata: Metadata = {
  title: "ADRI Society",
  description:
    "The Asian Development Research Institute (ADRI) was established and registered as a Society in 1991 — a non-profit civil society organisation dedicated to social science research.",
};

export default function ADRISocietyPage() {
  return (
    <AboutSubPage
      title="ADRI Society"
      lede="A non-profit civil society organisation dedicated to social science research, established and registered as a Society in 1991."
    >
      <div className="max-w-prose space-y-4">
        {ADRI_SOCIETY.intro.map((p) => (
          <p key={p} className="text-lg leading-relaxed text-slate">{p}</p>
        ))}
      </div>

      <h2 className="mt-12 text-heading">Broad objectives</h2>
      <ul className="mt-5 space-y-3">
        {ADRI_SOCIETY.objectives.map((o) => (
          <li key={o} className="flex items-start gap-3 rounded-card border border-line bg-white p-4 shadow-card">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest-50 text-forest">
              <Check className="h-4 w-4" aria-hidden />
            </span>
            <span className="text-ink/85">{o}</span>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-heading">Office bearers</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {ADRI_SOCIETY.officeBearers.map((m) => (
          <div key={m.role} className="rounded-card border border-line bg-white p-5 text-center shadow-card">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy-texture font-serif text-lg font-semibold text-white" aria-hidden>
              {getInitials(m.name)}
            </span>
            <p className="mt-3 font-serif text-lg font-semibold text-navy">{m.name}</p>
            <p className="text-sm text-forest">{m.role}</p>
          </div>
        ))}
      </div>

      <p className="mt-10 rounded-card border border-line bg-ivory-deep/50 p-5 text-sm text-slate">
        Content mirrors ADRI&apos;s current website and will be confirmed against ADRI&apos;s
        authoritative records before launch.
      </p>
    </AboutSubPage>
  );
}
