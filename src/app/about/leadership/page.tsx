import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Landmark, Users } from "lucide-react";
import { LEADERSHIP } from "@/lib/content";
import { AboutSubPage } from "@/components/AboutSubPage";
import { getInitials } from "@/lib/format";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "ADRI's leadership team, Board of Directors and committees guide the institute's research mission and governance.",
};

const RELATED = [
  {
    title: "Board of Directors",
    desc: "Governance, oversight and institutional accountability.",
    href: "/about/board-of-directors",
    icon: Landmark,
  },
  {
    title: "Committees",
    desc: "Standing committees for research ethics, finance and academic oversight.",
    href: "/about#committees",
    icon: Users,
  },
];

export default function LeadershipPage() {
  return (
    <AboutSubPage
      title="Leadership"
      lede="ADRI is led by an experienced team and governed by its Board of Directors and standing committees, committed to rigorous, independent research."
    >
      <div className="grid gap-5 sm:grid-cols-3">
        {LEADERSHIP.map((leader) => (
          <div key={leader.role} className="flex h-full flex-col rounded-card border border-line bg-white p-6 shadow-card">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-texture font-serif text-lg font-semibold text-white" aria-hidden>
              {getInitials(leader.name === leader.role ? "AD RI" : leader.name)}
            </span>
            <h2 className="mt-4 font-serif text-lg font-semibold text-navy">{leader.role}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate">{leader.bio}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-heading">Governance</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {RELATED.map((r) => (
          <Link
            key={r.href}
            href={r.href}
            className="group flex items-center gap-4 rounded-card border border-line bg-white p-5 shadow-card transition-all hover:-translate-y-1 hover:border-forest/30 hover:shadow-card-hover"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy transition-colors group-hover:bg-forest group-hover:text-white">
              <r.icon className="h-5 w-5" aria-hidden />
            </span>
            <span className="flex-1">
              <span className="block font-serif text-lg font-semibold text-navy">{r.title}</span>
              <span className="block text-sm text-slate">{r.desc}</span>
            </span>
            <ArrowRight className="h-4 w-4 text-slate transition-transform group-hover:translate-x-0.5 group-hover:text-forest" aria-hidden />
          </Link>
        ))}
      </div>
    </AboutSubPage>
  );
}
