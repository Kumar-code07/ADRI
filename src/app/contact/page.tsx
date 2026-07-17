import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail, Briefcase, Users2, Newspaper, BadgeCheck, ArrowRight } from "lucide-react";
import { CONTACT } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the Asian Development Research Institute — enquiries, collaborations, careers and media.",
};

const WORK_WITH_US = [
  { icon: Users2, title: "Collaborate", desc: "Partner with ADRI on development-focused research." },
  { icon: Briefcase, title: "Careers", desc: "Explore research and internship opportunities." },
  { icon: Newspaper, title: "Media", desc: "Media enquiries and institutional communications." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        lede="Questions, collaboration proposals, media enquiries or career interest — we'd be glad to hear from you."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <Container className="py-section">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* Form */}
          <div>
            <h2 className="text-heading">Send a message</h2>
            <p className="mt-2 text-slate">We aim to respond to enquiries within a few working days.</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          {/* Details */}
          <div>
            <h2 className="text-heading">Reach us</h2>
            <dl className="mt-6 space-y-5">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <dt className="text-sm font-semibold text-ink">Address</dt>
                  <dd className="mt-0.5 text-sm text-slate">{CONTACT.address}</dd>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest">
                  <Phone className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <dt className="text-sm font-semibold text-ink">Phone</dt>
                  <dd className="mt-0.5 text-sm text-slate">
                    <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="hover:text-forest">
                      {CONTACT.phone}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <dt className="text-sm font-semibold text-ink">Email</dt>
                  <dd className="mt-0.5 text-sm text-slate">
                    <a href={`mailto:${CONTACT.email}`} className="hover:text-forest">
                      {CONTACT.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            {/* Map placeholder */}
            <a
              href={CONTACT.mapUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-8 flex aspect-[16/9] items-center justify-center rounded-card border border-line bg-navy-texture text-center text-white transition-opacity hover:opacity-95"
            >
              <span>
                <MapPin className="mx-auto h-8 w-8 text-forest-100" aria-hidden />
                <span className="mt-2 block text-sm font-semibold">View on Google Maps</span>
                <span className="mt-0.5 block text-xs text-navy-100/70">Patna, Bihar, India</span>
              </span>
            </a>
          </div>
        </div>

        {/* Work with us */}
        <div id="work-with-us" className="mt-20 scroll-mt-24 border-t border-line pt-16" >
          <div id="careers" className="scroll-mt-24">
            <h2 className="text-display-md">Work with us</h2>
            <p className="mt-3 max-w-2xl text-lg text-slate">
              Opportunities for researchers, interns, institutions and collaborators to contribute
              to ADRI&apos;s mission.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {WORK_WITH_US.map((w) => (
              <div key={w.title} className="rounded-card border border-line bg-white p-6 shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy">
                  <w.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-4 font-serif text-lg font-semibold text-navy">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{w.desc}</p>
              </div>
            ))}
          </div>

          {/* Finished an internship? */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-card border border-forest/30 bg-forest-50 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest text-white">
                <BadgeCheck className="h-6 w-6" aria-hidden />
              </span>
              <div>
                <h3 className="font-serif text-lg font-semibold text-navy">Completed an internship at ADRI?</h3>
                <p className="mt-1 text-sm text-slate">
                  Verify your certificate and download your copy using your certificate ID.
                </p>
              </div>
            </div>
            <Link
              href="/verify-certificate"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
            >
              Verify certificate
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
        </div>
      </Container>
    </>
  );
}
