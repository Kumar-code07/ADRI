import { Info } from "lucide-react";
import { Container } from "./Container";

/**
 * Honest marker for the mock phase: content on these pages is realistic sample
 * data, not ADRI's authoritative records. Rendered once per page near the top
 * of the body.
 */
export function SampleNote({ children }: { children?: React.ReactNode }) {
  return (
    <Container>
      <div className="flex items-start gap-3 rounded-card border border-line bg-ivory-deep/60 px-4 py-3 text-sm text-slate">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden />
        <p>
          {children ??
            "Sample content for the front-end mock phase. Final copy, data and documents will be supplied from ADRI's authoritative records."}
        </p>
      </div>
    </Container>
  );
}
