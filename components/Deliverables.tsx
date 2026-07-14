"use client";

// Offer clarity (spec §4.7) as an editorial index list, not a card grid.

import { useI18n } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Deliverables() {
  const { d } = useI18n();
  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead eyebrow={d.deliver.eyebrow} headline={d.deliver.headline} />
        <div className="mt-10">
          {d.deliver.items.map((item, i) => (
            <Reveal key={item.title} delay={Math.min(i * 60, 240)}>
              <div className="grid items-baseline gap-2 border-t border-sand/60 py-6 last:border-b md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_auto] md:gap-8">
                <h3 className="font-display text-xl font-medium leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink/65">{item.body}</p>
                <div className="md:justify-self-end">
                  {"tag" in item && item.tag === "premium" && (
                    <span className="eyebrow border border-coral-deep px-2.5 py-1 text-[9px] text-coral-deep">
                      {d.deliver.tagPremium}
                    </span>
                  )}
                  {"tag" in item && item.tag === "inquiry" && (
                    <span className="eyebrow border border-sand px-2.5 py-1 text-[9px] text-ink/55">
                      {d.deliver.tagInquiry}
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
