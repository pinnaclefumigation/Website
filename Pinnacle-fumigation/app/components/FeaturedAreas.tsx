import Link from "next/link";
import { PROVINCES, slugify } from "../lib/areas";
import { FEATURED_AREAS } from "../lib/featured-areas";

export default function FeaturedAreas({ heading, intro }: { heading: string; intro: string }) {
  return (
    <section className="py-20 bg-brand-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-hazard mb-3">{"// Coverage"}</p>
          <h2 className="font-display uppercase text-3xl sm:text-4xl font-semibold text-paper tracking-tight">
            {heading}
          </h2>
          <p className="mt-4 text-paper/70 max-w-2xl mx-auto">{intro}</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          {PROVINCES.map((province) => (
            <div key={province} className="bg-paper/5 border border-paper/10 p-6">
              <h3 className="font-display uppercase text-hazard font-semibold text-xl tracking-tight mb-5">
                {province}
              </h3>
              <div className="flex flex-col gap-5">
                {FEATURED_AREAS[province].map((group) => (
                  <div key={group.city}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-paper/50 mb-2">{group.city}</p>
                    <div className="flex flex-wrap gap-2">
                      {group.suburbs.map((suburb) => (
                        <Link
                          key={suburb.slug}
                          href={`/${suburb.service}/${suburb.slug}`}
                          className="font-mono text-[11px] uppercase tracking-wide text-paper/80 border border-paper/20 px-3 py-1.5 hover:border-hazard hover:text-hazard transition-colors"
                        >
                          {suburb.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href={`/areas#${slugify(province)}`}
                className="inline-block mt-6 font-mono text-xs uppercase tracking-wide text-hazard underline underline-offset-4"
              >
                All {province} areas →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
