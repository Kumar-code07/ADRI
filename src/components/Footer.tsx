import Link from "next/link";
import Image from "next/image";
import { Facebook, Linkedin, Youtube, MapPin, Phone, Mail } from "lucide-react";
import { FOOTER_COLUMNS, SOCIAL_LINKS, CONTACT } from "@/lib/content";
import { Container } from "./ui/Container";
import { XIcon } from "./ui/XIcon";
import { FooterNewsletter } from "./FooterNewsletter";

const socialIcon = {
  facebook: Facebook,
  twitter: XIcon,
  linkedin: Linkedin,
  youtube: Youtube,
} as const;

export function Footer() {
  return (
    <footer className="bg-navy-texture text-navy-100">
      <Container className="py-16 lg:py-20">
        <FooterNewsletter />
        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
          {/* Brand */}
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-20 w-18 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
                <Image
                  src="/assets/adri-logo-icon.png"
                  alt="ADRI logo"
                  width={40}
                  height={40}
                  className="h-full w-auto"
                />
              </span>
              <div className="leading-none">
                <p className="font-serif text-2xl font-semibold text-white">
                  ADRI
                </p>
                <p className="mt-1 text-[0.62rem] font-medium uppercase tracking-[0.12em] text-navy-100/70">
                  Asian Development Research Institute
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-navy-100/80">
              ADRI advances evidence-led policy and practice for a more
              equitable, resilient and sustainable future.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map((s) => {
                const Icon = socialIcon[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-forest hover:bg-forest hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-white">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-navy-100/80 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Connect (address, phone, email) — now a column beside the others */}
          <address className="not-italic">
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-white">
              Connect
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-navy-100/80">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-forest-100"
                  aria-hidden
                />
                <span>{CONTACT.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                  className="flex items-start gap-2.5 text-sm text-navy-100/80 transition-colors hover:text-white"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest-100"
                    aria-hidden
                  />
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-start gap-2.5 text-sm text-navy-100/80 transition-colors hover:text-white"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest-100"
                    aria-hidden
                  />
                  <span className="break-all">{CONTACT.email}</span>
                </a>
              </li>
            </ul>
          </address>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-5 text-xs text-navy-100/60 sm:flex-row">
          <p>© {new Date().getFullYear()} ADRI. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/accessibility" className="hover:text-white">
              Accessibility
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
