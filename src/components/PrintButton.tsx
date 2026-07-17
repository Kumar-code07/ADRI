"use client";

import { Download } from "lucide-react";

/**
 * Triggers the browser print dialog, from which the user can "Save as PDF".
 * Print styles (globals.css) isolate the certificate sheet so only it prints.
 */
export function PrintButton({ label = "Download PDF" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
    >
      <Download className="h-4 w-4" aria-hidden />
      {label}
    </button>
  );
}
