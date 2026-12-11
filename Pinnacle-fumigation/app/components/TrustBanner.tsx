import type { ReactNode } from "react";

// Fill these in to show the numbers on the badges; leave as null to show
// the badge without a number. The Google badge only shows once a rating is set.
const PCO_REGISTRATION_NUMBER = null as string | null;
const SAPCA_MEMBER_NUMBER = null as string | null;
const BBBEE_LEVEL = null as string | null; // e.g. "1"
const GOOGLE_RATING = null as { stars: string; reviews: number } | null; // e.g. { stars: "4.9", reviews: 52 }

interface Badge {
  title: string;
  detail: string;
  icon: ReactNode;
}

const iconClass = "w-6 h-6";

const BADGES: Badge[] = [
  {
    title: "Registered PCOs",
    detail: PCO_REGISTRATION_NUMBER
      ? `Act 36 of 1947 · Reg. ${PCO_REGISTRATION_NUMBER}`
      : "Registered under Act 36 of 1947",
    icon: (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "SAPCA Member",
    detail: SAPCA_MEMBER_NUMBER
      ? `Member No. ${SAPCA_MEMBER_NUMBER}`
      : "South African Pest Control Association",
    icon: (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Fully Insured",
    detail: "Public liability cover",
    icon: (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3l8 4v5c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V7l8-4z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v8M8 12h8" />
      </svg>
    ),
  },
  {
    title: BBBEE_LEVEL ? `B-BBEE Level ${BBBEE_LEVEL}` : "B-BBEE Compliant",
    detail: "Certified contributor",
    icon: (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  ...(GOOGLE_RATING
    ? [
        {
          title: `${GOOGLE_RATING.stars}★ on Google`,
          detail: `${GOOGLE_RATING.reviews} reviews`,
          icon: (
            <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ),
        },
      ]
    : []),
  {
    title: "3-Month Guarantee",
    detail: "On every service",
    icon: (
      <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export default function TrustBanner() {
  return (
    <section aria-label="Registrations and accreditations" className="bg-hazard">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-flow-col lg:auto-cols-fr gap-x-6 gap-y-5">
          {BADGES.map((badge) => (
            <li key={badge.title} className="flex items-center gap-3">
              <span className="w-11 h-11 shrink-0 bg-brand-deep text-hazard flex items-center justify-center">
                {badge.icon}
              </span>
              <span>
                <span className="block font-display uppercase text-brand-deep font-semibold text-sm leading-tight tracking-tight">
                  {badge.title}
                </span>
                <span className="block text-brand-deep/70 text-xs leading-snug">{badge.detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
