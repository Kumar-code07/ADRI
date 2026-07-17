import type { Metadata } from "next";
import { ShieldCheck, Download, Search } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { VerifyClient } from "./VerifyClient";

export const metadata: Metadata = {
  title: "Verify Internship Certificate",
  description:
    "Verify the authenticity of an ADRI internship certificate and download a copy. Enter your certificate ID to confirm it is recorded in ADRI's registry.",
};

const STEPS = [
  { icon: Search, title: "Enter your ID", desc: "Type the certificate ID printed on your ADRI internship certificate." },
  { icon: ShieldCheck, title: "Verify authenticity", desc: "We confirm it against ADRI's certificate registry in real time." },
  { icon: Download, title: "View & download", desc: "Open your certificate and download a copy as a PDF." },
];

export default function VerifyCertificatePage({
  searchParams,
}: {
  searchParams: { id?: string };
}) {
  return (
    <>
      <PageHero
        eyebrow="Internships"
        title="Verify your internship certificate"
        lede="Completed an internship at ADRI? Confirm your certificate is genuine and download your copy — anyone can also use this to verify a certificate's authenticity."
        crumbs={[{ label: "Home", href: "/" }, { label: "Verify Certificate" }]}
      />

      <Container className="py-section">
        <VerifyClient initialId={searchParams.id ?? ""} />

        <div className="mx-auto mt-16 max-w-4xl border-t border-line pt-12">
          <h2 className="text-center text-heading">How it works</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <div key={s.title} className="rounded-card border border-line bg-white p-6 text-center shadow-card">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-navy-50 text-navy">
                  <s.icon className="h-6 w-6" aria-hidden />
                </span>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-forest">
                  Step {i + 1}
                </p>
                <h3 className="mt-1 font-serif text-lg font-semibold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
