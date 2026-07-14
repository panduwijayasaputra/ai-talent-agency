"use client";

import { useI18n } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function HowItWorks() {
  const { d } = useI18n();
  return (
    <section id="how" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead eyebrow={d.how.eyebrow} headline={d.how.headline} />
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {d.how.steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 110}>
                <div className="border-t border-sand/80 pt-5">
                  <span className="font-display text-3xl font-light text-coral-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-medium leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
