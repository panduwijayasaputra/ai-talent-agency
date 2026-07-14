"use client";

import { Reveal } from "./Reveal";

export function SectionHead({
  eyebrow,
  headline,
  sub,
  dark,
}: {
  eyebrow: string;
  headline: string;
  sub?: string;
  dark?: boolean;
}) {
  return (
    <Reveal className="max-w-2xl">
      <p
        className={`eyebrow flex items-center gap-3 ${
          dark ? "text-cream/80" : "text-coral-deep"
        }`}
      >
        <span className="h-px w-8 bg-coral" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-display text-[clamp(1.9rem,4.2vw,3.1rem)] leading-[1.05] font-medium tracking-[-0.01em] ${
          dark ? "text-cream" : "text-ink"
        }`}
      >
        {headline}
      </h2>
      {sub && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            dark ? "text-cream/70" : "text-ink/65"
          }`}
        >
          {sub}
        </p>
      )}
    </Reveal>
  );
}
