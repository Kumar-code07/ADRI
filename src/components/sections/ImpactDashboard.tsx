import { Calendar, FolderOpen, MapPin, BookOpen, Landmark } from "lucide-react";
import { IMPACT_STATS } from "@/lib/content";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { StatCounter } from "../ui/StatCounter";
import { Reveal } from "../ui/Reveal";

const icons = {
  calendar: Calendar,
  folder: FolderOpen,
  "map-pin": MapPin,
  book: BookOpen,
  landmark: Landmark,
} as const;

export function ImpactDashboard() {
  return (
    <section id="impact" className="py-section" aria-labelledby="impact-title">
      <Container>
        <SectionHeading
          eyebrow="Institutional Impact"
          title="Decades of research, measured in outcomes"
          lede="ADRI's work reflects decades of research, policy engagement and development-focused initiatives across Bihar and beyond."
          align="center"
          id="impact-title"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {IMPACT_STATS.map((stat, i) => {
            const Icon = icons[stat.icon];
            return (
              <Reveal
                key={stat.label}
                delay={i * 80}
                className="group flex flex-col rounded-card border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-forest/30 hover:shadow-card"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy transition-colors group-hover:bg-forest group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <p className="mt-5 font-serif text-4xl font-semibold text-navy">
                  <StatCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">{stat.label}</p>
                <p className="mt-2 text-sm leading-snug text-slate">{stat.description}</p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
