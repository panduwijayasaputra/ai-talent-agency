"use client";

import { useI18n } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Problem() {
  const { d } = useI18n();
  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead eyebrow={d.problem.eyebrow} headline={d.problem.headline} />
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {d.problem.items.map((item, i) => {
            const isSolution = i === 2;
            return (
              <Reveal key={item.title} delay={i * 110}>
                <div
                  className={`border-t-2 pt-5 ${
                    isSolution ? "border-coral" : "border-sand/80"
                  }`}
                >
                  <h3
                    className={`font-display text-xl font-medium leading-snug ${
                      isSolution ? "text-coral-deep" : ""
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/65">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
