"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ShieldCheck, ShieldX, ArrowRight, CalendarDays } from "lucide-react";
import { getCertificate, DEMO_CERTIFICATE_ID, type Certificate } from "@/lib/certificates";
import { formatDate } from "@/lib/format";

type Result = { status: "idle" } | { status: "found"; cert: Certificate } | { status: "missing"; id: string };

export function VerifyClient({ initialId = "" }: { initialId?: string }) {
  const [value, setValue] = useState(initialId);
  // Resolve an initial deep-linked id immediately (e.g. from a QR link).
  const [result, setResult] = useState<Result>(() => {
    if (!initialId.trim()) return { status: "idle" };
    const cert = getCertificate(initialId);
    return cert ? { status: "found", cert } : { status: "missing", id: initialId };
  });

  const check = (raw: string) => {
    const id = raw.trim();
    if (!id) return setResult({ status: "idle" });
    const cert = getCertificate(id);
    setResult(cert ? { status: "found", cert } : { status: "missing", id });
  };

  return (
    <div className="mx-auto max-w-2xl">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          check(value);
        }}
        className="rounded-card border border-line bg-white p-6 shadow-card sm:p-8"
      >
        <label htmlFor="cert-id" className="block text-sm font-semibold text-ink">
          Certificate ID
        </label>
        <p className="mt-1 text-sm text-slate">
          Enter the ID printed on your ADRI internship certificate (e.g.{" "}
          <button
            type="button"
            onClick={() => {
              setValue(DEMO_CERTIFICATE_ID);
              check(DEMO_CERTIFICATE_ID);
            }}
            className="font-medium text-forest underline underline-offset-2"
          >
            {DEMO_CERTIFICATE_ID}
          </button>
          ).
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            id="cert-id"
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="ADRI-INT-YYYY-NNNN"
            className="min-h-[52px] flex-1 rounded-full border border-line bg-white px-6 font-mono text-ink placeholder:text-slate-light focus:border-forest focus:outline-none"
            autoComplete="off"
            spellCheck={false}
          />
          <button
            type="submit"
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-forest px-7 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
          >
            <Search className="h-4 w-4" aria-hidden />
            Verify
          </button>
        </div>
      </form>

      <div className="mt-6" aria-live="polite">
        {result.status === "found" ? <FoundCard cert={result.cert} /> : null}
        {result.status === "missing" ? <MissingCard id={result.id} /> : null}
      </div>
    </div>
  );
}

function FoundCard({ cert }: { cert: Certificate }) {
  return (
    <div className="overflow-hidden rounded-card border border-forest/30 bg-white shadow-card">
      <div className="flex items-center gap-3 bg-forest px-6 py-4 text-white">
        <ShieldCheck className="h-6 w-6" aria-hidden />
        <div>
          <p className="font-semibold">Verified — genuine ADRI certificate</p>
          <p className="text-sm text-white/85">This certificate is recorded in ADRI&apos;s registry.</p>
        </div>
      </div>
      <dl className="grid gap-x-8 gap-y-4 p-6 sm:grid-cols-2">
        <Field label="Certificate holder" value={cert.holderName} />
        <Field label="Certificate ID" value={cert.id} mono />
        <Field label="Programme" value={cert.programme} />
        <Field label="Department / Centre" value={cert.department} />
        <Field label="Mentor" value={cert.mentor} />
        <Field label="Grade" value={cert.grade} />
        <Field
          label="Duration"
          value={`${formatDate(cert.startDate)} — ${formatDate(cert.endDate)}`}
          icon
        />
        <Field label="Issued on" value={formatDate(cert.issueDate)} icon />
      </dl>
      <div className="border-t border-line px-6 py-4">
        <Link
          href={`/certificate/${cert.id}`}
          className="group inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
        >
          View &amp; download certificate
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>
    </div>
  );
}

function MissingCard({ id }: { id: string }) {
  return (
    <div className="rounded-card border border-crimson/30 bg-white p-6 shadow-card">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-crimson/10 text-crimson-700">
          <ShieldX className="h-6 w-6" aria-hidden />
        </span>
        <div>
          <p className="font-serif text-lg font-semibold text-navy">No certificate found</p>
          <p className="mt-1 text-sm text-slate">
            We couldn&apos;t find a certificate with the ID{" "}
            <span className="font-mono text-ink">{id}</span>. Check for typos, or contact ADRI if you
            believe this is an error.
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  mono,
  icon,
}: {
  label: string;
  value: string;
  mono?: boolean;
  icon?: boolean;
}) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-slate">{label}</dt>
      <dd className={`mt-1 flex items-center gap-1.5 text-ink ${mono ? "font-mono text-sm" : ""}`}>
        {icon ? <CalendarDays className="h-4 w-4 text-forest" aria-hidden /> : null}
        {value}
      </dd>
    </div>
  );
}
