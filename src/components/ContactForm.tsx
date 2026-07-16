"use client";

import { useState } from "react";
import { Check, Send } from "lucide-react";

const SUBJECTS = ["General enquiry", "Research collaboration", "Media", "Careers", "Other"];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="flex flex-col items-center rounded-card border border-forest/30 bg-forest-50 p-10 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-white">
          <Check className="h-6 w-6" aria-hidden />
        </span>
        <h3 className="mt-4 font-serif text-xl font-semibold text-navy">Thank you</h3>
        <p className="mt-2 max-w-sm text-sm text-slate">
          Your message has been received (sample form). ADRI&apos;s team will respond to genuine
          enquiries once this is wired to the mail backend.
        </p>
      </div>
    );
  }

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" required>
          <input id="name" name="name" type="text" required className={inputClass} />
        </Field>
        <Field id="email" label="Email" required>
          <input id="email" name="email" type="email" required className={inputClass} />
        </Field>
      </div>
      <Field id="subject" label="Subject">
        <select id="subject" name="subject" className={inputClass} defaultValue={SUBJECTS[0]}>
          {SUBJECTS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </Field>
      <Field id="message" label="Message" required>
        <textarea id="message" name="message" rows={5} required className={inputClass} />
      </Field>
      <button
        type="submit"
        className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-forest px-7 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
      >
        Send message
        <Send className="h-4 w-4" aria-hidden />
      </button>
    </form>
  );
}

const inputClass =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-slate-light focus:border-forest focus:outline-none";

function Field({
  id,
  label,
  required,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {required ? <span className="text-crimson"> *</span> : null}
      </label>
      {children}
    </div>
  );
}
