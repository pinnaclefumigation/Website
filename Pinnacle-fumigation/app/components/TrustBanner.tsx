import Image from "next/image";
import type { ReactNode } from "react";

// Fill these in to show the numbers on the badges; leave as null to hide them.
const PCO_REGISTRATION_NUMBER = null as string | null;
const SAPCA_MEMBER_NUMBER = null as string | null;
const BBBEE_LEVEL = null as string | null; // e.g. "1"
const GOOGLE_RATING = null as string | null; // e.g. "4.9"
const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/search/?api=1&query=Pinnacle+Fumigation+Services";

interface Badge {
  key: string;
  mark: ReactNode;
  title: string;
  detail: string;
  href?: string;
}

const iconBox = "w-14 h-14 shrink-0 rounded-full flex items-center justify-center";

const BADGES: Badge[] = [
  {
    key: "sapca",
    mark: (
      <Image
        src="/accreditations/sapca.png"
        alt="SAPCA – South African Pest Control Association"
        width={1385}
        height={512}
        className="h-14 w-auto"
      />
    ),
    title: "SAPCA Member",
    detail: SAPCA_MEMBER_NUMBER ? `Member No. ${SAPCA_MEMBER_NUMBER}` : "South African Pest Control Association",
  },
  {
    key: "pco",
    mark: (
      <span className={`${iconBox} bg-brand-deep text-hazard`}>
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      </span>
    ),
    title: "Registered PCO",
    detail: PCO_REGISTRATION_NUMBER ? `Act 36 of 1947 · Reg. ${PCO_REGISTRATION_NUMBER}` : "Act 36 of 1947",
  },
  {
    key: "bbbee",
    mark: (
      <span className={`${iconBox} bg-hazard text-brand-deep border-2 border-brand-deep font-display font-bold text-[11px] leading-none text-center`}>
        B-BBEE
      </span>
    ),
    title: BBBEE_LEVEL ? `B-BBEE Level ${BBBEE_LEVEL}` : "B-BBEE Certified",
    detail: "Certified contributor",
  },
  {
    key: "certificates",
    mark: (
      <span className={`${iconBox} bg-brand-deep text-hazard`}>
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 12h6m-6 4h4M7 3h7l5 5v11a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M14 3v5h5" />
        </svg>
      </span>
    ),
    title: "Fumigation Certificates",
    detail: "For property sales, audits & compliance",
  },
  {
    key: "guarantee",
    mark: (
      <span className={`${iconBox} bg-hazard text-brand-deep border-2 border-brand-deep font-display font-bold leading-none text-center`}>
        <span>
          <span className="block text-lg">3</span>
          <span className="block text-[9px] tracking-wide">MONTH</span>
        </span>
      </span>
    ),
    title: "3-Month Guarantee",
    detail: "100% satisfaction guaranteed",
  },
  {
    key: "google",
    mark: (
      <span className={`${iconBox} bg-white border border-ink/10`}>
        <svg className="w-7 h-7" viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
        </svg>
      </span>
    ),
    title: GOOGLE_RATING ? `${GOOGLE_RATING}★ Google Reviews` : "Google Reviews",
    detail: "Read what our clients say",
    href: GOOGLE_REVIEWS_URL,
  },
];

/** Logo banner shown at the bottom of every page, just above the footer. */
export default function TrustBanner() {
  return (
    <section aria-label="Accreditations and memberships" className="bg-paper border-t border-ink/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <p className="text-center font-mono text-xs uppercase tracking-[0.2em] text-ink/50 mb-8">
          Accredited · Registered · Trusted
        </p>
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-8 items-start">
          {BADGES.map((badge) => {
            const body = (
              <>
                <span className="h-16 flex items-center justify-center">{badge.mark}</span>
                <span className="block mt-3 font-display uppercase text-brand-deep font-semibold text-sm leading-tight tracking-tight">
                  {badge.title}
                </span>
                <span className="block mt-1 text-ink/60 text-xs leading-snug">{badge.detail}</span>
              </>
            );
            return (
              <li key={badge.key} className="text-center">
                {badge.href ? (
                  <a
                    href={badge.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center hover:opacity-80 transition-opacity"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="flex flex-col items-center">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
