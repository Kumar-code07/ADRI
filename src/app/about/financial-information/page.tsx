import type { Metadata } from "next";
import { Download, FileText } from "lucide-react";
import { FINANCIAL_INFORMATION } from "@/lib/content";
import { AboutSubPage } from "@/components/AboutSubPage";

export const metadata: Metadata = {
  title: "Financial Information",
  description:
    "ADRI's audited accounts, FCRA statements and statutory financial disclosures, published in the interest of transparency.",
};

export default function FinancialInformationPage() {
  return (
    <AboutSubPage title="Financial Information" lede={FINANCIAL_INFORMATION.intro}>
      <div className="space-y-10">
        {FINANCIAL_INFORMATION.groups.map((group) => (
          <section key={group.title}>
            <h2 className="font-serif text-xl font-semibold text-navy">{group.title}</h2>
            <p className="mt-1 text-sm text-slate">{group.note}</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {group.items.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    className="flex w-full items-center gap-3 rounded-card border border-line bg-white p-4 text-left shadow-card transition-all hover:-translate-y-0.5 hover:border-forest/30 hover:shadow-card-hover"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy">
                      <FileText className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="flex-1 font-medium text-ink">
                      {group.title.replace("FCRA ", "").replace("Annual ", "")} {item}
                    </span>
                    <Download className="h-4 w-4 shrink-0 text-forest" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-10 rounded-card border border-line bg-ivory-deep/50 p-5 text-sm text-slate">
        Document links are placeholders for the mock phase. Final audited accounts and statutory
        filings will be linked from ADRI&apos;s authoritative records.
      </p>
    </AboutSubPage>
  );
}
