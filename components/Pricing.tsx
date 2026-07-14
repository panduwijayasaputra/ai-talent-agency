"use client";

// Indicative pricing (spec §4.8). "Rp X" is a deliberate, clearly-marked
// placeholder — real numbers are an open decision (spec §14).

import { useI18n } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Pricing() {
  const { d } = useI18n();
  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead eyebrow={d.pricing.eyebrow} headline={d.pricing.headline} />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {d.pricing.tiers.map((tier, i) => {
            const highlight = i === 1;
            return (
              <Reveal key={tier.name} delay={i * 100} className="h-full">
                <div
                  className={`relative flex h-full flex-col border bg-panel p-7 ${
                    highlight
                      ? "border-coral/70 shadow-[0_24px_48px_-16px_rgba(214,38,29,0.35)]"
                      : "border-sand/70"
                  }`}
                >
                  {highlight && (
                    <span className="eyebrow absolute -top-3 left-7 bg-coral-deep px-3 py-1 text-[9px] text-paper">
                      {d.pricing.highlight}
                    </span>
                  )}
                  <h3 className="font-display text-xl font-medium">{tier.name}</h3>
                  <p className="mt-1.5 text-sm text-ink/60">{tier.desc}</p>
                  <p className="mt-6 mb-8">
                    {tier.price ? (
                      <>
                        <span className="text-sm text-ink/50">
                          {d.pricing.from}{" "}
                        </span>
                        <span className="font-display text-4xl font-medium">
                          {tier.price}
                        </span>
                      </>
                    ) : (
                      <span className="font-display text-4xl font-medium">
                        {d.pricing.custom}
                      </span>
                    )}
                  </p>
                  <a
                    href="#contact"
                    className={`mt-auto ${highlight ? "btn-primary" : "btn-outline"}`}
                  >
                    {d.pricing.cta}
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm italic leading-relaxed text-ink/60">
            {d.pricing.anchor}
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-center text-xs text-ink/45">
            {d.pricing.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
