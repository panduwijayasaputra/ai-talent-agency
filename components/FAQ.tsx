"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { SectionHead } from "./SectionHead";

export function FAQ() {
  const { d } = useI18n();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHead eyebrow={d.faq.eyebrow} headline={d.faq.headline} />
        <div className="mt-10">
          {d.faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="border-b border-sand/60">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left font-medium"
                  >
                    <span>{item.q}</span>
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 select-none font-display text-xl leading-none text-coral-deep transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  hidden={!isOpen}
                  className="max-w-2xl pb-5 text-sm leading-relaxed text-ink/65"
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
