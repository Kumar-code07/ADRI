"use client";

import { useState } from "react";
import { Send, Check } from "lucide-react";

/** Compact newsletter signup for the footer (moved here from the homepage). */
export function FooterNewsletter() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="grid gap-6 border-b border-white/10 pb-10 lg:grid-cols-2 lg:items-center lg:gap-12">
      <div>
        <h3 className="font-serif text-xl font-semibold text-white">
          Stay connected
        </h3>
        <p className="mt-1 text-sm text-navy-100/80">
          Research, insight and ideas — updates on publications, findings and upcoming events.
        </p>
      </div>
      <form
        className="flex flex-col gap-3 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
      >
        <label htmlFor="footer-email" className="sr-only">
          Email address
        </label>
        <input
          id="footer-email"
          type="email"
          required
          placeholder="you@example.com"
          disabled={submitted}
          className="min-h-[48px] flex-1 rounded-full border border-white/20 bg-white/5 px-5 text-white placeholder:text-navy-100/50 focus:border-forest-100 focus:outline-none"
        />
        <button
          type="submit"
          disabled={submitted}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-forest px-6 text-sm font-semibold text-white transition-colors hover:bg-forest-600 disabled:bg-forest-800"
        >
          {submitted ? (
            <>
              <Check className="h-4 w-4" aria-hidden /> Subscribed
            </>
          ) : (
            <>
              Subscribe <Send className="h-4 w-4" aria-hidden />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
