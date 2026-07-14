"use client";

// Social-proof slot (spec §4.9) — ships honest: "pilot campaigns in
// progress", no fabricated logos, metrics, or quotes (spec §12).

import { useI18n } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function CaseStudy() {
  const { d } = useI18n();
  return (
    <section className="pb-20 md:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead eyebrow={d.caseStudy.eyebrow} headline={d.caseStudy.headline} />
        <Reveal>
          <div className="mt-10 border border-dashed border-sand px-6 py-12 text-center">
            <p className="eyebrow inline-flex items-center gap-2 text-[10px] text-coral-deep">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-coral motion-safe:animate-pulse"
              />
              {d.caseStudy.pilot}
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink/60">
              {d.caseStudy.body}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
