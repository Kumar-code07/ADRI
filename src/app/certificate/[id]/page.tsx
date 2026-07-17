import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { CERTIFICATES, getCertificate } from "@/lib/certificates";
import { Container } from "@/components/ui/Container";
import { PrintButton } from "@/components/PrintButton";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return CERTIFICATES.map((c) => ({ id: c.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const cert = getCertificate(params.id);
  if (!cert) return { title: "Certificate" };
  return {
    title: `Certificate — ${cert.holderName}`,
    description: `ADRI internship certificate for ${cert.holderName} (${cert.id}).`,
    robots: { index: false }, // individual certificates shouldn't be indexed
  };
}

export default function CertificatePage({ params }: { params: { id: string } }) {
  const cert = getCertificate(params.id);
  if (!cert) notFound();

  return (
    <div className="bg-ivory-deep/40 py-10 print:bg-white print:py-0">
      <Container>
        {/* Toolbar — hidden when printing */}
        <div className="no-print mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href={`/verify-certificate?id=${cert.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-forest"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to verification
          </Link>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-50 px-3 py-1.5 text-xs font-semibold text-forest-800">
              <ShieldCheck className="h-4 w-4" aria-hidden />
              Verified authentic
            </span>
            <PrintButton />
          </div>
        </div>

        {/* Certificate sheet */}
        <article className="certificate-sheet mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-card border border-line bg-white shadow-card print:rounded-none print:border-0 print:shadow-none">
            {/* Decorative frame */}
            <div className="pointer-events-none absolute inset-3 rounded-[10px] border border-forest/25 print:inset-4" aria-hidden />
            <div className="pointer-events-none absolute inset-0 bg-navy-texture opacity-[0.03]" aria-hidden />

            <div className="relative px-8 py-12 sm:px-16 sm:py-16 text-center">
              {/* Header */}
              <div className="flex items-center justify-center gap-3">
                <Image src="/assets/adri-logo-icon.png" alt="" width={48} height={48} className="h-11 w-auto" />
                <div className="text-left">
                  <p className="font-serif text-xl font-semibold text-navy">ADRI</p>
                  <p className="text-[0.6rem] font-medium uppercase tracking-[0.14em] text-slate">
                    Asian Development Research Institute
                  </p>
                </div>
              </div>

              <p className="mt-10 text-xs font-semibold uppercase tracking-[0.24em] text-forest">
                Certificate of Internship Completion
              </p>
              <div className="mx-auto mt-2 h-px w-24 bg-line" />

              <p className="mt-8 text-sm text-slate">This is to certify that</p>
              <h1 className="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">
                {cert.holderName}
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink/85">
                has successfully completed the{" "}
                <span className="font-semibold text-navy">{cert.programme}</span> at{" "}
                {cert.department}, under the mentorship of {cert.mentor}, from{" "}
                <span className="whitespace-nowrap">{formatDate(cert.startDate)}</span> to{" "}
                <span className="whitespace-nowrap">{formatDate(cert.endDate)}</span>, with an overall
                assessment of <span className="font-semibold text-navy">{cert.grade}</span>.
              </p>

              {/* Footer: signatures + meta */}
              <div className="mt-14 grid grid-cols-1 items-end gap-8 sm:grid-cols-3">
                <div className="text-center">
                  <div className="mx-auto h-px w-40 bg-ink/40" />
                  <p className="mt-2 text-sm font-medium text-ink">Director</p>
                  <p className="text-xs text-slate">ADRI, Patna</p>
                </div>

                <div className="order-first sm:order-none">
                  <span className="mx-auto flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-forest/40 text-forest">
                    <ShieldCheck className="h-6 w-6" aria-hidden />
                    <span className="mt-0.5 text-[0.55rem] font-bold uppercase tracking-wider">Verified</span>
                  </span>
                </div>

                <div className="text-center">
                  <div className="mx-auto h-px w-40 bg-ink/40" />
                  <p className="mt-2 text-sm font-medium text-ink">Member Secretary</p>
                  <p className="text-xs text-slate">ADRI, Patna</p>
                </div>
              </div>

              <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-line pt-5 text-xs text-slate sm:flex-row">
                <span>
                  Certificate ID: <span className="font-mono text-ink">{cert.id}</span>
                </span>
                <span>Issued on {formatDate(cert.issueDate)}</span>
                <span>Verify at adriindia.org/verify-certificate</span>
              </div>
            </div>
          </div>
        </article>

        <p className="no-print mx-auto mt-6 max-w-4xl text-center text-xs text-slate">
          Sample certificate for the mock phase. In production, certificates are issued from ADRI&apos;s
          records after internship completion and editorial verification.
        </p>
      </Container>
    </div>
  );
}
