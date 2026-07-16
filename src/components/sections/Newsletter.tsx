"use client";

import { useState } from "react";
import { Send, Check } from "lucide-react";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="border-t border-line py-section" aria-labelledby="newsletter-title">
      <Container>
        <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow">
              <span className="h-px w-6 bg-current opacity-60" aria-hidden />
              Stay Connected
            </span>
            <h2 id="newsletter-title" className="mt-3 text-heading">
              Research, insight and ideas — delivered thoughtfully
            </h2>
            <p className="mt-3 max-w-md text-slate">
              Receive updates on publications, research findings and upcoming events.
            </p>
          </div>

          <form
            className="flex flex-col gap-3 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="you@example.com"
              className="min-h-[52px] flex-1 rounded-full border border-line bg-white px-6 text-ink placeholder:text-slate-light focus:border-forest focus:outline-none"
              disabled={submitted}
            />
            <button
              type="submit"
              disabled={submitted}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-forest px-7 text-sm font-semibold text-white transition-colors hover:bg-forest-800 disabled:bg-forest-800"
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
        </Reveal>
      </Container>
    </section>
  );
}
