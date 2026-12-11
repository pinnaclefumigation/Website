import Link from "next/link";

export const SERVICE_NAV_LINKS = [
  { label: "Bed Bugs", href: "/bed-bug-treatment" },
  { label: "Rodents & Rats", href: "/rodent-control" },
  { label: "Cockroaches", href: "/cockroach-control" },
  { label: "Termites & Other Pests", href: "/termite-and-pest-control" },
  { label: "Fog Fumigation", href: "/fog-fumigation" },
  { label: "Sanitising", href: "/sanitising-and-disinfection" },
];

/** Second header row on desktop, listing every service page. */
export function ServiceNavStrip() {
  return (
    <div className="hidden lg:block bg-brand-deep border-t border-paper/10">
      <nav
        aria-label="Services"
        className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 h-11 flex items-center justify-center gap-6 xl:gap-9"
      >
        {SERVICE_NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="font-mono text-[11px] uppercase tracking-[0.15em] text-paper/70 hover:text-hazard transition-colors whitespace-nowrap"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

/** Service links for the mobile menu. */
export function ServiceNavMobile({ onNavigate }: { onNavigate: () => void }) {
  return (
    <>
      <p className="pt-3 pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-hazard">Our Services</p>
      {SERVICE_NAV_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className="block py-2.5 pl-3 font-mono text-xs uppercase tracking-[0.15em] text-paper/75 hover:text-hazard"
        >
          {link.label}
        </Link>
      ))}
      <div className="border-b border-paper/10 mb-1 mt-2" />
    </>
  );
}
