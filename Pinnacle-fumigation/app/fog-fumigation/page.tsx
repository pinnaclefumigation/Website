import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import WhatsAppButton from "../components/WhatsAppButton";
import Faq from "../components/Faq";
import QuoteForm from "../components/QuoteForm";
import TrustBanner from "../components/TrustBanner";
import { REVIEWS } from "../content";
import FeaturedAreas from "../components/FeaturedAreas";
import { SITE_URL } from "../site-config";

const PAGE_PATH = "/fog-fumigation";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const TITLE = "Fog Fumigation (ULV Fogging)";
const DESCRIPTION =
  "Professional fog fumigation for homes and businesses in Gauteng, KwaZulu-Natal and the Western Cape. ULV fogging reaches ceilings, corners and voids to knock down cockroaches, flies, mosquitoes, fleas and more. Free quotes, 24/7 support.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: `${TITLE} | Pinnacle Fumigation Services`,
    description: DESCRIPTION,
    url: PAGE_PATH,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Pinnacle Fumigation Services`,
    description: DESCRIPTION,
  },
};

const TARGET_PESTS = [
  { name: "Cockroaches", note: "Flushes and treats roaches hiding in cracks, cupboards and appliance voids." },
  { name: "Flies", note: "Fast knock-down of adult flies in kitchens, bins areas and warehouses." },
  { name: "Mosquitoes", note: "Treats resting mosquitoes in rooms, gardens and outbuildings." },
  { name: "Fleas", note: "Reaches carpets, bedding and pet areas where fleas spread." },
  { name: "Bed Bugs", note: "Supports a full bed bug programme by treating the wider room." },
  { name: "Moths & Flying Insects", note: "Clears airborne and resting insects across large open spaces." },
];

const PREMISES = [
  "Homes & Flats",
  "Offices",
  "Warehouses & Storage",
  "Restaurants & Kitchens",
  "Hotels, Lodges & B&Bs",
  "Schools & Churches",
  "Factories & Industrial Sites",
  "Gardens & Outdoor Areas",
];

const BENEFITS = [
  {
    title: "Reaches Hidden Areas",
    description:
      "The fine fog drifts into ceilings, corners, behind furniture and into voids that sprays and baits can't reach.",
  },
  {
    title: "Fast Knock-Down",
    description:
      "Flying and crawling insects are treated across the whole space in one application — ideal for heavy infestations.",
  },
  {
    title: "Covers Large Spaces",
    description:
      "Warehouses, halls and open-plan areas are treated quickly and evenly, keeping downtime for your business short.",
  },
  {
    title: "Less Residue & Mess",
    description:
      "Ultra-low-volume droplets use less product than wet spraying, leaving surfaces drier and easier to clean afterwards.",
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Inspection",
    description:
      "A technician assesses the pest, the size of the space and any sensitive areas, then recommends the right treatment.",
  },
  {
    step: "02",
    title: "Preparation",
    description:
      "We give you a simple checklist — cover food, remove pets, switch off fans and air-conditioning, and vacate the premises.",
  },
  {
    step: "03",
    title: "Fogging",
    description:
      "Our team applies an approved insecticide as a fine ULV fog, working room by room so every corner is covered.",
  },
  {
    step: "04",
    title: "Re-Entry & Guarantee",
    description:
      "We tell you when it's safe to return and ventilate. Your treatment is covered by our 3-month guarantee.",
  },
];

const PREP_CHECKLIST = [
  "Store or seal all food, dishes and utensils",
  "Remove pets, fish tanks and indoor plants (or cover tanks and switch off pumps)",
  "Switch off fans, air-conditioning and open flames such as pilot lights",
  "Cover electronics and open cupboards and drawers so the fog can reach inside",
  "Everyone leaves the premises during treatment",
  "Return only once your technician confirms the re-entry time, then open windows to ventilate",
];

const CLIPS = [
  { src: "/fogging-fumigation.mp4", title: "Fogging in Progress", note: "ULV fog filling an indoor space." },
  { src: "/fogging-fumigation-3.mp4", title: "Room Treatment", note: "Working room by room for full coverage." },
  { src: "/fogging-fumigation-4.mp4", title: "Ceiling & Corners", note: "Fog drifting into high and hidden areas." },
  { src: "/fogging-fumigation-6.mp4", title: "Large Space Fogging", note: "Even coverage across open areas." },
];

const FOG_FAQS = [
  {
    question: "What is fog fumigation?",
    answer:
      "Fog fumigation (also called fogging) turns an approved insecticide into a very fine mist using an ultra-low-volume (ULV) or thermal fogging machine. The tiny droplets hang in the air and drift into cracks, ceilings and voids, treating flying and crawling insects throughout the space.",
  },
  {
    question: "Is fog fumigation safe for my family and pets?",
    answer:
      "Yes, when done correctly. Everyone — including pets — leaves the premises during treatment, and you only return once your technician confirms it is safe. After ventilating, the treated space is safe to use as normal.",
  },
  {
    question: "How long do I need to stay out after fogging?",
    answer:
      "It depends on the product used and the size of the space, but it's usually a few hours. Your technician will give you an exact re-entry time on the day.",
  },
  {
    question: "Which pests does fogging work best on?",
    answer:
      "Fogging is most effective against flying and exposed insects such as flies, mosquitoes, moths, cockroaches and fleas. For termites, rodents or heavy bed bug infestations we combine fogging with targeted treatments for a complete result.",
  },
  {
    question: "Do I need to clean up after a fogging treatment?",
    answer:
      "Open windows to ventilate, then wipe down kitchen counters and food-preparation surfaces. Avoid mopping skirting boards and cracks for a few days so the treatment keeps working.",
  },
  {
    question: "Do you offer a guarantee?",
    answer:
      "Yes. All our services come with a 3-month guarantee. If the pests come back within 3 months of your treatment, contact us and we'll return and re-treat at no extra cost.",
  },
  {
    question: "How much does fog fumigation cost?",
    answer:
      "Pricing depends on the size of the property, the pest and how severe the infestation is. Contact us for a free, no-obligation quote.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Fog Fumigation",
      serviceType: "Fog Fumigation (ULV Fogging)",
      description: DESCRIPTION,
      url: PAGE_URL,
      provider: {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#business`,
        name: "Pinnacle Fumigation Services",
        image: `${SITE_URL}/PinnacleFumigationLogo.jpeg`,
        telephone: "+27677595706",
        email: "pinnaclefumigation@gmail.com",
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
      mainEntity: FOG_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Fog Fumigation", item: PAGE_URL },
      ],
    },
  ],
};

const CheckIcon = () => (
  <svg className="w-4 h-4 text-hazard-deep shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);

export default function FogFumigationPage() {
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
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard mb-4">{"// Specialist Service"}</p>
            <h1 className="font-display uppercase text-4xl sm:text-5xl font-semibold text-paper leading-[1.05] mb-6 tracking-tight">
              Fog Fumigation
            </h1>
            <p className="text-lg text-paper/70 leading-relaxed max-w-2xl mb-8">
              Our ULV fogging treatment fills your home or business with a
              fine insecticide mist that reaches ceilings, corners and voids —
              knocking down cockroaches, flies, mosquitoes, fleas and other
              insects where ordinary sprays can&apos;t reach.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2 bg-hazard text-brand-deep font-semibold text-base px-8 py-4 rounded-sm hover:bg-paper transition-colors uppercase tracking-wide"
              >
                Get a Free Fogging Quote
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
          </div>
          <div className="hidden lg:block border border-paper/10 bg-brand">
            <video
              src="/fogging-fumigation-8.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Technician performing fog fumigation"
              className="w-full aspect-[9/16] max-h-[520px] object-cover"
            />
          </div>
        </div>
      </section>

      <TrustBanner />

      {/* ── WHAT IS FOGGING ── */}
      <section className="py-20 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard-deep mb-3">{"// How Fogging Works"}</p>
            <h2 className="font-display uppercase text-3xl sm:text-4xl font-semibold text-brand-deep tracking-tight mb-6">
              What Is Fog Fumigation?
            </h2>
            <p className="text-ink/60 leading-relaxed mb-4">
              Fog fumigation uses an ultra-low-volume (ULV) or thermal fogging
              machine to break an approved insecticide into microscopic
              droplets. The fog hangs in the air and drifts into every part of
              the room — under furniture, behind appliances, into ceiling
              spaces and wall cracks — so insects have nowhere to hide.
            </p>
            <p className="text-ink/60 leading-relaxed">
              It&apos;s the go-to treatment for flying insects and fast-spreading
              infestations, and it works well alongside targeted gel, bait and
              residual treatments for a longer-lasting result.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-px bg-ink/10 border border-ink/10 self-start">
            {BENEFITS.map((b) => (
              <div key={b.title} className="bg-paper p-6">
                <h3 className="font-display uppercase text-brand-deep font-semibold text-base mb-2 tracking-tight">
                  {b.title}
                </h3>
                <p className="text-ink/60 text-sm leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PESTS & PREMISES ── */}
      <section className="py-20 bg-brand-deep">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard mb-3">{"// Targets"}</p>
            <h2 className="font-display uppercase text-3xl sm:text-4xl font-semibold text-paper tracking-tight">
              Pests Fogging Treats
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {TARGET_PESTS.map((pest) => (
              <div key={pest.name} className="bg-paper/5 border border-paper/10 p-6 hover:bg-paper/10 transition-colors">
                <h3 className="font-display uppercase text-paper font-semibold mb-1 tracking-tight">{pest.name}</h3>
                <p className="text-paper/60 text-sm leading-relaxed">{pest.note}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-paper/10 pt-8 flex flex-wrap items-center gap-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-paper/40 mr-2">Ideal for —</p>
            {PREMISES.map((p) => (
              <span
                key={p}
                className="font-mono text-[10px] uppercase tracking-wide text-paper/70 border border-paper/20 px-3 py-1.5"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-20 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard-deep mb-3">{"// Process"}</p>
            <h2 className="font-display uppercase text-3xl sm:text-4xl font-semibold text-brand-deep tracking-tight">
              How a Fogging Treatment Works
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map((step) => (
              <div key={step.step}>
                <p className="font-mono text-3xl font-semibold text-hazard-deep mb-2">{step.step}</p>
                <h3 className="font-display uppercase text-brand-deep font-semibold text-base mb-2 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-ink/60 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PREPARATION ── */}
      <section className="py-20 bg-paper-dim">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard-deep mb-3">{"// Before We Arrive"}</p>
          <h2 className="font-display uppercase text-3xl sm:text-4xl font-semibold text-brand-deep tracking-tight mb-6">
            Preparing for Fog Fumigation
          </h2>
          <p className="text-ink/60 leading-relaxed mb-8">
            A little preparation keeps everyone safe and makes the treatment
            more effective. Your technician will confirm the details when you
            book.
          </p>
          <ul className="grid sm:grid-cols-2 gap-4">
            {PREP_CHECKLIST.map((item) => (
              <li key={item} className="flex gap-3 bg-paper border border-ink/10 p-4 text-sm text-ink/70">
                <CheckIcon />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── VIDEOS ── */}
      <section className="py-20 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard-deep mb-3">{"// On Site"}</p>
            <h2 className="font-display uppercase text-3xl sm:text-4xl font-semibold text-brand-deep tracking-tight">
              See Fogging in Action
            </h2>
            <p className="mt-4 text-ink/60 max-w-2xl mx-auto">
              Footage from real Pinnacle fogging callouts.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {CLIPS.map((clip) => (
              <div key={clip.src} className="bg-paper-dim border border-ink/10">
                <video
                  src={clip.src}
                  controls
                  preload="metadata"
                  playsInline
                  className="w-full aspect-[9/16] bg-brand-deep object-cover"
                >
                  Your browser does not support the video tag.
                </video>
                <div className="p-4">
                  <h3 className="font-display uppercase text-brand-deep font-semibold text-sm tracking-tight">
                    {clip.title}
                  </h3>
                  <p className="text-ink/50 text-xs mt-1">{clip.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeaturedAreas
        heading="Fog Fumigation Near You"
        intro="We offer fogging treatments across Gauteng, KwaZulu-Natal and the Western Cape. Find your area below."
      />

      {/* ── FAQ ── */}
      <section className="py-20 bg-paper-dim">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard-deep mb-3">{"// FAQ"}</p>
            <h2 className="font-display uppercase text-3xl sm:text-4xl font-semibold text-brand-deep tracking-tight">
              Fog Fumigation FAQs
            </h2>
          </div>
          <Faq items={FOG_FAQS} />
        </div>
      </section>

      {/* ── QUOTE ── */}
      <section id="quote" className="py-20 bg-brand-deep">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard mb-3">{"// Get In Touch"}</p>
              <h2 className="font-display uppercase text-3xl sm:text-4xl font-semibold text-paper mb-6 tracking-tight">
                Book Fog Fumigation
              </h2>
              <p className="text-paper/70 leading-relaxed mb-8">
                Tell us about your property and pest problem and one of our
                specialists will get back to you with a free, no-obligation
                fogging quote. We service homes and businesses across
                Gauteng, KwaZulu-Natal and the Western Cape.
              </p>
              <div className="flex flex-col gap-3 text-paper">
                <a href="tel:+27677595706" className="font-semibold hover:text-hazard transition-colors">
                  Call / WhatsApp: 067 759 5706
                </a>
                <a href="mailto:pinnaclefumigation@gmail.com" className="font-semibold hover:text-hazard transition-colors">
                  pinnaclefumigation@gmail.com
                </a>
                <p className="font-mono text-xs uppercase tracking-wide text-paper/50">Available 24/7</p>
                <Link
                  href="/areas"
                  className="font-mono text-xs uppercase tracking-wide text-hazard underline underline-offset-4 mt-2"
                >
                  See all areas we serve →
                </Link>
              </div>
            </div>
            <div className="bg-paper p-8">
              <QuoteForm area="Fog Fumigation page" />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}
