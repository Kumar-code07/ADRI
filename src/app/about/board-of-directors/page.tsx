import type { Metadata } from "next";
import { BOARD_OF_DIRECTORS } from "@/lib/content";
import { AboutSubPage } from "@/components/AboutSubPage";
import { getInitials } from "@/lib/format";

export const metadata: Metadata = {
  title: "Board of Directors",
  description:
    "The Board of Directors of the Asian Development Research Institute (ADRI) — governance, oversight and institutional accountability.",
};

export default function BoardOfDirectorsPage() {
  return (
    <AboutSubPage title="Board of Directors" lede={BOARD_OF_DIRECTORS.intro}>
      <div className="grid gap-4 sm:grid-cols-2">
        {BOARD_OF_DIRECTORS.members.map((m) => (
          <div
            key={m.name}
            className="flex items-center gap-4 rounded-card border border-line bg-white p-5 shadow-card"
          >
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy-texture font-serif text-base font-semibold text-white"
              aria-hidden
            >
              {getInitials(m.name)}
            </span>
            <div>
              <p className="font-serif text-lg font-semibold text-navy">{m.name}</p>
              <p className="text-sm text-slate">{m.role}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-10 rounded-card border border-line bg-ivory-deep/50 p-5 text-sm text-slate">
        Board composition mirrors ADRI&apos;s current website and will be confirmed against
        ADRI&apos;s authoritative records before launch.
      </p>
    </AboutSubPage>
  );
}
