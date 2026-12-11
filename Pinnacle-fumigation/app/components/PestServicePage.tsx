import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import WhatsAppButton from "./WhatsAppButton";
import Faq from "./Faq";
import QuoteForm from "./QuoteForm";
import TrustBanner from "./TrustBanner";
import FeaturedAreas from "./FeaturedAreas";
import { REVIEWS } from "../content";
import { SITE_URL, SOCIAL_LINKS } from "../site-config";
import { SERVICE_PAGE_LINKS, type PestService } from "../lib/pest-services";

export function pestServiceMetadata(service: PestService): Metadata {
  const path = `/${service.slug}`;
  const fullTitle = `${service.metaTitle} | Pinnacle Fumigation Services`;
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description: service.metaDescription, url: path, type: "website" },
    twitter: { card: "summary_large_image", title: fullTitle, description: service.metaDescription },
  };
}

function structuredData(service: PestService) {
  const url = `${SITE_URL}/${service.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.h1,
        serviceType: service.serviceType,
        description: service.metaDescription,
        url,
        image: `${SITE_URL}${service.heroImage?.src ?? "/PinnacleFumigationLogo.jpeg"}`,
        provider: {
          "@type": "LocalBusiness",
          "@id": `${SITE_URL}/#business`,
          name: "Pinnacle Fumigation Services",
          image: `${SITE_URL}/PinnacleFumigationLogo.jpeg`,
          telephone: "+27677595706",
          email: "pinnaclefumigation@gmail.com",
          sameAs: SOCIAL_LINKS.map((s) => s.href),
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "5",
            reviewCount: String(REVIEWS.length),
          },
        },
        areaServed: [
          { "@type": "State", name: "Gauteng" },
          { "@type": "State", name: "KwaZulu-Natal" },
          { "@type": "State", name: "Western Cape" },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: service.shortName, item: url },
        ],
      },
    ],
  };
}

const CheckIcon = () => (
  <svg className="w-4 h-4 text-hazard-deep shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);

export default function PestServicePage({ service }: { service: PestService }) {
  const otherServices = SERVICE_PAGE_LINKS.filter((l) => l.href !== `/${service.slug}`);

  return (
    <div className="min-h-screen bg-paper text-ink font-body">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(service)) }}
      />

      <SiteHeader />

      {/* ── HERO ── */}
      <section className="relative bg-brand-deep pt-28 lg:pt-[9.75rem] pb-16 overflow-hidden">
        <div className="absolute inset-0 paper-grain opacity-10" />
        <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 grid gap-12 items-center ${service.heroImage ? "lg:grid-cols-[1.4fr_1fr]" : ""}`}>
          <div>
            <nav aria-label="Breadcrumb" className="font-mono text-[10px] uppercase tracking-[0.15em] text-paper/40 mb-4">
              <Link href="/" className="hover:text-hazard">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-paper/70">{service.shortName}</span>
            </nav>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard mb-4">{service.eyebrow}</p>
            <h1 className="font-display uppercase text-4xl sm:text-5xl font-semibold text-paper leading-[1.05] mb-6 tracking-tight">
              {service.h1}
            </h1>
            <p className="text-lg text-paper/70 leading-relaxed max-w-2xl mb-8">{service.intro}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2 bg-hazard text-brand-deep font-semibold text-base px-8 py-4 rounded-sm hover:bg-paper transition-colors uppercase tracking-wide"
              >
                Get a Free Quote
              </a>
              <a
                href="https://wa.me/27677595706"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-paper/30 text-paper font-semibold text-base px-8 py-4 rounded-sm hover:border-hazard hover:text-hazard transition-colors uppercase tracking-wide"
              >
                WhatsApp Us
              </a>
            </div>
            <div className="grid grid-cols-3 mt-12 pt-8 border-t border-paper/10 divide-x divide-paper/10 max-w-xl">
              {[
                { value: "24/7", label: "Support Available" },
                { value: "100%", label: "Satisfaction Goal" },
                ...(service.showGuarantee === false ? [] : [{ value: "3-Month", label: "Guarantee" }]),
              ].map((stat) => (
                <div key={stat.label} className="px-4 first:pl-0">
                  <p className="font-mono text-2xl sm:text-3xl font-semibold text-hazard">{stat.value}</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-paper/50 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          {service.heroImage && (
            <div className="relative hidden lg:block aspect-[4/5] border border-paper/10">
              <Image
                src={service.heroImage.src}
                alt={service.heroImage.alt}
                fill
                priority
                sizes="(max-width: 1024px) 0px, 40vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>

      <TrustBanner />

      {/* ── SIGNS ── */}
      <section className="py-20 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard-deep mb-3">{service.labels?.signs ?? "// Warning Signs"}</p>
            <h2 className="font-display uppercase text-3xl sm:text-4xl font-semibold text-brand-deep tracking-tight mb-4">
              {service.signsHeading}
            </h2>
            <p className="text-ink/60 leading-relaxed">{service.signsIntro}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/10 border border-ink/10">
            {service.signs.map((sign, i) => (
              <div key={sign.title} className="bg-paper p-6">
                <p className="font-mono text-xs text-hazard-deep mb-2">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-display uppercase text-brand-deep font-semibold text-base mb-2 tracking-tight">
                  {sign.title}
                </h3>
                <p className="text-ink/60 text-sm leading-relaxed">{sign.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY PROFESSIONAL ── */}
      <section className="py-20 bg-paper-dim">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard-deep mb-3">{service.labels?.why ?? "// Why Call a Professional"}</p>
          <h2 className="font-display uppercase text-3xl sm:text-4xl font-semibold text-brand-deep tracking-tight mb-6">
            {service.whyHeading}
          </h2>
          <div className="flex flex-col gap-4 mb-10">
            {service.why.map((p) => (
              <p key={p.slice(0, 40)} className="text-ink/70 leading-relaxed">{p}</p>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/40 mr-1">{service.labels?.premises ?? "We treat —"}</p>
            {service.premises.map((p) => (
              <span
                key={p}
                className="font-mono text-[10px] uppercase tracking-wide text-brand-deep border border-ink/15 bg-paper px-3 py-1.5"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── TYPES ── */}
      <section className="py-20 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard-deep mb-3">{service.labels?.types ?? "// Field Guide"}</p>
            <h2 className="font-display uppercase text-3xl sm:text-4xl font-semibold text-brand-deep tracking-tight">
              {service.typesHeading}
            </h2>
            <p className="mt-4 text-ink/60 max-w-2xl mx-auto">{service.typesIntro}</p>
          </div>
          <div
            className={`grid sm:grid-cols-2 gap-5 ${service.types.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
          >
            {service.types.map((type) => (
              <div key={type.name} className="bg-paper-dim border border-ink/10 flex flex-col">
                {type.image && (
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={type.image}
                      alt={`${type.name} (${type.latin})`}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-display uppercase text-brand-deep font-semibold text-base tracking-tight">
                    {type.name}
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-wide text-rust mb-2">{type.latin}</p>
                  <p className="text-ink/60 text-sm leading-relaxed">{type.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-20 bg-brand-deep">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard mb-3">{"// Process"}</p>
            <h2 className="font-display uppercase text-3xl sm:text-4xl font-semibold text-paper tracking-tight">
              {service.processHeading}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step, i) => (
              <div key={step.title} className="bg-paper/5 border border-paper/10 p-6">
                <p className="font-mono text-3xl font-semibold text-hazard mb-2">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-display uppercase text-paper font-semibold text-base mb-2 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-paper/60 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PREP & PREVENTION ── */}
      <section className="py-20 bg-paper-dim">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          {[
            { eyebrow: "// Before We Arrive", heading: service.prepHeading, items: service.prep },
            { eyebrow: "// Prevention", heading: service.preventionHeading, items: service.prevention },
          ].map((block) => (
            <div key={block.heading}>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard-deep mb-3">{block.eyebrow}</p>
              <h2 className="font-display uppercase text-2xl sm:text-3xl font-semibold text-brand-deep tracking-tight mb-6">
                {block.heading}
              </h2>
              <ul className="flex flex-col gap-3">
                {block.items.map((item) => (
                  <li key={item} className="flex gap-3 bg-paper border border-ink/10 p-4 text-sm text-ink/70">
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── RELATED READING ── */}
      <section className="py-16 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard-deep mb-4">{"// Learn More"}</p>
            <ul className="flex flex-col gap-3">
              {service.related.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-brand-deep font-semibold underline underline-offset-4 decoration-hazard-deep/50 hover:text-hazard-deep"
                  >
                    {link.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard-deep mb-4">{"// Other Services"}</p>
            <div className="flex flex-wrap gap-3">
              {otherServices.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-mono text-xs uppercase tracking-wide text-brand-deep border border-ink/15 bg-paper px-4 py-2.5 hover:border-hazard-deep hover:bg-hazard/10 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FeaturedAreas
        heading={service.areasHeading}
        intro={`We provide ${service.shortName.toLowerCase()} across Gauteng, KwaZulu-Natal and the Western Cape. Find your area below.`}
      />

      {/* ── FAQ ── */}
      <section className="py-20 bg-paper-dim">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard-deep mb-3">{"// FAQ"}</p>
            <h2 className="font-display uppercase text-3xl sm:text-4xl font-semibold text-brand-deep tracking-tight">
              {service.faqHeading}
            </h2>
          </div>
          <Faq items={service.faqs} />
        </div>
      </section>

      {/* ── QUOTE ── */}
      <section id="quote" className="py-20 bg-brand-deep">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard mb-3">{"// Get In Touch"}</p>
              <h2 className="font-display uppercase text-3xl sm:text-4xl font-semibold text-paper mb-6 tracking-tight">
                {service.quoteHeading}
              </h2>
              <p className="text-paper/70 leading-relaxed mb-8">{service.quoteText}</p>
              <div className="flex flex-col gap-3 text-paper">
                <a href="tel:+27677595706" className="font-semibold hover:text-hazard transition-colors">
                  Call / WhatsApp: 067 759 5706
                </a>
                <a href="mailto:pinnaclefumigation@gmail.com" className="font-semibold hover:text-hazard transition-colors">
                  pinnaclefumigation@gmail.com
                </a>
                <p className="font-mono text-xs uppercase tracking-wide text-paper/50">Available 24/7</p>
              </div>
            </div>
            <div className="bg-paper p-8">
              <QuoteForm area={`${service.shortName} page`} />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}


