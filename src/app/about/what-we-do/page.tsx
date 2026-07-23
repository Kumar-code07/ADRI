import type { Metadata } from "next";
import { FlaskConical, Scale, Cpu, GraduationCap } from "lucide-react";
import { WHAT_WE_DO } from "@/lib/content";
import { AboutSubPage } from "@/components/AboutSubPage";

export const metadata: Metadata = {
  title: "What We Do",
  description:
    "ADRI's core service areas — research & evidence generation, policy advisory & institutional strengthening, AI & data solutions, and capacity building & learning.",
};

const icons = {
  flask: FlaskConical,
  scale: Scale,
  cpu: Cpu,
  graduation: GraduationCap,
} as const;

export default function WhatWeDoPage() {
  return (
    <AboutSubPage
      title="What We Do"
      lede="ADRI's work spans four connected service areas — from generating evidence to strengthening institutions, applying data and AI, and building capacity."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {WHAT_WE_DO.map((service) => {
          const Icon = icons[service.icon];
          return (
            <div key={service.title} className="flex h-full flex-col rounded-card border border-line bg-white p-6 shadow-card">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-50 text-forest">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h2 className="mt-5 font-serif text-xl font-semibold text-navy">{service.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate">{service.description}</p>
            </div>
          );
        })}
      </div>
    </AboutSubPage>
  );
}
