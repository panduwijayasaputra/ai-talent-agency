"use client";

// The differentiator section (spec §4.5) — full-bleed forest band with
// "certificate" gravity and the rotating curation seal.

import { useI18n } from "@/lib/i18n";
import { BRAND } from "@/lib/site";
import { Reveal } from "./Reveal";
import { Seal } from "./Seal";
import { SectionHead } from "./SectionHead";

export function Standards() {
  const { d } = useI18n();
  return (
    <section id="standards" className="bg-forest py-20 text-cream md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_auto]">
        <div>
          <SectionHead
            dark
            eyebrow={d.standards.eyebrow}
            headline={d.standards.headline}
            sub={d.standards.intro}
          />

          <ol className="mt-10 grid gap-x-12 sm:grid-cols-2">
            {d.standards.items.map((item, i) => (
              <li key={item.title} className="border-t border-cream/15 py-5">
                <Reveal delay={(i % 2) * 90}>
                  <span
                    aria-hidden="true"
                    className="font-display text-2xl font-light text-coral"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-medium">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-cream/65">
                    {item.body}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal>
            <p className="mt-8 max-w-xl border-l-2 border-coral pl-5 font-display text-lg italic leading-relaxed text-cream/90">
              {d.standards.close}
            </p>
          </Reveal>
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-32">
            <Seal
              solid={false}
              text={`${d.standards.sealTop} · ${BRAND} · ${d.standards.sealBottom} ·`}
              className="h-52 w-52 text-cream/85 motion-safe:animate-spin-slow"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
