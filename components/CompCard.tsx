"use client";

// The signature component (spec §5/§6.2): a digital modeling-agency comp
// card — portrait, display-type name, stat lines, verified seal. Portraits
// carry a duotone treatment that lifts to full color on hover/focus.

import type { Talent } from "@/data/talents";
import { useI18n } from "@/lib/i18n";
import { Seal } from "./Seal";

export function CompCard({
  talent,
  onOpen,
  compact = false,
  eager = false,
}: {
  talent: Talent;
  onOpen?: (t: Talent) => void;
  compact?: boolean;
  eager?: boolean;
}) {
  const { d, lang } = useI18n();
  const tagline = lang === "id" ? talent.tagline_id : talent.tagline_en;
  const cats = talent.categories
    .map((c) => d.categories[c] ?? c)
    .join(" · ");
  const langs = talent.languages.map((l) => l.toUpperCase()).join(" / ");

  return (
    <article className="group relative flex h-full flex-col border border-sand/60 bg-panel shadow-[0_1px_2px_rgba(0,0,0,0.4)] transition-all duration-500 hover:-translate-y-1 hover:border-sand hover:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)] focus-within:-translate-y-1 focus-within:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)]">
      <div className="relative aspect-[3/4] overflow-hidden bg-sand/30">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={talent.portrait}
          alt={d.a11y.portraitAlt(talent.name)}
          width={900}
          height={1200}
          loading={eager ? "eager" : "lazy"}
          className="portrait-img h-full w-full object-cover"
        />
        <span className="eyebrow absolute left-3 top-3 bg-paper/85 px-2 py-1 text-[9px] text-ink/80 backdrop-blur-sm">
          {d.roster.virtualPersona}
        </span>
        <Seal className="absolute -bottom-8 right-3 h-[74px] w-[74px] -rotate-12 text-coral-deep drop-shadow-sm" />
      </div>

      <div className={`flex flex-1 flex-col ${compact ? "px-4 pb-4 pt-3" : "px-5 pb-5 pt-4"}`}>
        <h3 className="pr-14 font-display text-2xl font-medium leading-none tracking-tight">
          {talent.name}
        </h3>
        <p className="mt-1.5 pr-12 text-sm leading-snug text-ink/60">{tagline}</p>

        {!compact && (
          <dl className="mt-4 border-t border-sand/50 text-xs">
            <div className="flex items-baseline justify-between gap-4 border-b border-sand/40 py-2">
              <dt className="eyebrow text-[9px] text-ink/45">
                {d.roster.categoriesLabel}
              </dt>
              <dd className="text-right font-medium text-ink/80">{cats}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-2">
              <dt className="eyebrow text-[9px] text-ink/45">
                {d.roster.locationLabel}
              </dt>
              <dd className="text-right font-medium text-ink/80">
                {talent.location} · {langs}
              </dd>
            </div>
          </dl>
        )}

        <div className={`flex items-center justify-between ${compact ? "mt-3" : "mt-auto pt-3"}`}>
          {onOpen ? (
            <button
              type="button"
              onClick={() => onOpen(talent)}
              aria-haspopup="dialog"
              className="eyebrow text-left text-[10px] text-coral-deep transition-colors group-hover:text-ink after:absolute after:inset-0 after:content-['']"
            >
              {d.roster.viewProfile} →
            </button>
          ) : (
            <span />
          )}
          <span className="relative z-10 flex items-center gap-1.5 text-[11px] text-ink/55">
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                talent.available ? "bg-[#2e7d54]" : "bg-sand"
              }`}
            />
            {talent.available ? d.roster.available : d.roster.booked}
          </span>
        </div>
      </div>
    </article>
  );
}
