import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import WhatsAppButton from "../components/WhatsAppButton";
import QuoteForm from "../components/QuoteForm";
import TrustBanner from "../components/TrustBanner";
import SocialIcon from "../components/SocialIcon";
import { PROVINCES } from "../lib/areas";
import { SITE_URL, SOCIAL_LINKS } from "../site-config";

const DESCRIPTION =
  "Contact Pinnacle Fumigation Services for a free fumigation or pest control quote. Call or WhatsApp 067 759 5706, email us, or message us on social media — available 24/7 across Gauteng, KwaZulu-Natal and the Western Cape.";

export const metadata: Metadata = {
  title: "Contact Us",
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us | Pinnacle Fumigation Services",
    description: DESCRIPTION,
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Pinnacle Fumigation Services",
    description: DESCRIPTION,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      name: "Contact Pinnacle Fumigation Services",
      url: `${SITE_URL}/contact`,
      about: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Contact Us", item: `${SITE_URL}/contact` },
      ],
    },
  ],
};

interface ContactMethod {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  icon: ReactNode;
}

const CONTACT_METHODS: ContactMethod[] = [
  {
    label: "Call Us",
    value: "067 759 5706",
    href: "tel:+27677595706",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h2.28a1 1 0 01.97.76l.92 3.68a1 1 0 01-.27.95l-1.6 1.6a12.04 12.04 0 005.66 5.66l1.6-1.6a1 1 0 01.95-.27l3.68.92a1 1 0 01.76.97V19a2 2 0 01-2 2h-1C8.82 21 3 15.18 3 8V6z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    value: "Chat on 067 759 5706",
    href: "https://wa.me/27677595706",
    external: true,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.42-4.03 8-9 8a9.86 9.86 0 01-4.26-.95L3 20l1.4-3.72A7.62 7.62 0 013 12c0-4.42 4.03-8 9-8s9 3.58 9 8z" />
      </svg>
    ),
  },
  {
    label: "Email",
    value: "pinnaclefumigation@gmail.com",
    href: "mailto:pinnaclefumigation@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "Working Hours",
    value: "24/7 — including weekends",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-paper text-ink font-body">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <SiteHeader />

      {/* ── HERO ── */}
      <section className="relative bg-brand-deep pt-28 lg:pt-[9.75rem] pb-16 overflow-hidden">
        <div className="absolute inset-0 paper-grain opacity-10" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard mb-4">{"// Get In Touch"}</p>
          <h1 className="font-display uppercase text-4xl sm:text-5xl font-semibold text-paper leading-[1.05] mb-6 tracking-tight">
            Contact Us
          </h1>
          <p className="text-lg text-paper/70 leading-relaxed max-w-2xl">
            Got a pest problem? Call, WhatsApp or email us — or fill in the
            form below for a free, no-obligation quote. We&apos;re available
            24/7 across Gauteng, KwaZulu-Natal and the Western Cape, and
            every service comes with a 3-month guarantee.
          </p>
        </div>
      </section>

      <TrustBanner />

      {/* ── CONTACT METHODS ── */}
      <section className="py-16 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-ink/10 border border-ink/10">
            {CONTACT_METHODS.map((method) => {
              const body = (
                <>
                  <div className="w-12 h-12 bg-hazard text-brand-deep flex items-center justify-center mb-4">
                    {method.icon}
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 mb-1">{method.label}</p>
                  <p className="font-semibold text-brand-deep break-words">{method.value}</p>
                </>
              );
              return method.href ? (
                <a
                  key={method.label}
                  href={method.href}
                  {...(method.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="bg-paper p-6 hover:bg-hazard/10 transition-colors"
                >
                  {body}
                </a>
              ) : (
                <div key={method.label} className="bg-paper p-6">
                  {body}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FORM + SOCIAL ── */}
      <section id="quote" className="py-20 bg-paper-dim">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.3fr_1fr] gap-12">
          <div className="bg-paper border border-ink/10 p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard-deep mb-3">{"// Free Quote"}</p>
            <h2 className="font-display uppercase text-2xl sm:text-3xl font-semibold text-brand-deep tracking-tight mb-6">
              Send Us a Message
            </h2>
            <QuoteForm area="Contact page" />
          </div>

          <div className="flex flex-col gap-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard-deep mb-3">{"// Follow Us"}</p>
              <h2 className="font-display uppercase text-2xl sm:text-3xl font-semibold text-brand-deep tracking-tight mb-4">
                Find Us on Social Media
              </h2>
              <p className="text-ink/60 leading-relaxed mb-6">
                See our latest jobs, before-and-after results and pest
                prevention tips — or send us a message directly.
              </p>
              <div className="flex flex-col gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 bg-brand-deep text-paper p-5 hover:bg-brand transition-colors group"
                  >
                    <span className="w-12 h-12 bg-hazard text-brand-deep flex items-center justify-center shrink-0">
                      <SocialIcon platform={social.platform} className="w-6 h-6" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.15em] text-paper/50">
                        {social.label}
                      </span>
                      <span className="block font-semibold">{social.handle}</span>
                    </span>
                    <span className="text-hazard group-hover:translate-x-1 transition-transform" aria-hidden="true">
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="border-t border-ink/10 pt-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard-deep mb-3">{"// Where We Work"}</p>
              <p className="text-ink/60 leading-relaxed mb-4">
                We service homes and businesses across:
              </p>
              <div className="flex flex-wrap gap-3">
                {PROVINCES.map((province) => (
                  <Link
                    key={province}
                    href={`/areas#${province.toLowerCase().replace(/\s+/g, "-")}`}
                    className="font-mono text-xs uppercase tracking-wide text-brand-deep border border-ink/15 bg-paper px-4 py-2.5 hover:border-hazard-deep hover:bg-hazard/10 transition-colors"
                  >
                    {province}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}
