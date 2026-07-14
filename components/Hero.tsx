"use client";

// Hero — dark cinematic agency composition (refs/valeri-models.webp):
// mixed sans/serif headline with the intro paragraph opposite, a left
// rail of CTAs + data-derived stats, and the roster as a hover-accordion
// row of talent panels: the active panel holds the featured width and
// caption, the rest collapse to vertical strips with rotated labels.
// Panel order reshuffles every page load. Masked headline lines rise in,
// panels wipe open while portraits settle from a slow zoom, and the
// trust strip runs as a ticker — the page's one orchestrated motion
// moment; prefers-reduced-motion collapses it.

import { useEffect, useState, type CSSProperties } from "react";
import { allCategories, talents, type Talent } from "@/data/talents";
import { useI18n } from "@/lib/i18n";
import { TalentModal } from "./TalentModal";

const delay = (s: number) => ({ animationDelay: `${s}s` }) as CSSProperties;

function HeroPanel({
  talent,
  at,
  active,
  collapsible = false,
  eager,
  priority,
  onOpen,
  onActivate,
  className = "",
}: {
  talent: Talent;
  at: number;
  active: boolean;
  collapsible?: boolean;
  eager?: boolean;
  priority?: boolean;
  onOpen: (t: Talent) => void;
  onActivate?: () => void;
}) {
  const { d, lang } = useI18n();
  const tagline = lang === "id" ? talent.tagline_id : talent.tagline_en;

  return (
    <article
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={`group relative animate-wipe-up overflow-hidden bg-panel ${
        collapsible
          ? "min-w-0 basis-0 transition-[flex-grow] duration-500 ease-out"
          : ""
      } ${className}`}
      style={{
        ...delay(at),
        ...(collapsible ? { flexGrow: active ? 2.3 : 1 } : {}),
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={talent.portrait}
        alt={d.a11y.portraitAlt(talent.name)}
        width={900}
        height={1200}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        className="portrait-img h-full w-full animate-settle object-cover"
        style={delay(at)}
      />
      <span
        className={`eyebrow absolute left-3 top-3 bg-paper/85 px-2 py-1 text-[9px] text-ink/80 backdrop-blur-sm transition-opacity duration-300 ${
          active ? "opacity-100" : "opacity-0"
        }`}
      >
        {d.roster.virtualPersona}
      </span>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-paper/95 via-paper/40 to-transparent"
      />

      {/* Expanded caption — the "featured card" face */}
      <div
        className={`absolute inset-x-0 bottom-0 p-5 transition-opacity duration-300 ${
          active ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <h3 className="font-display text-2xl font-medium tracking-tight md:text-3xl">
          {talent.name}
        </h3>
        <p className="mt-1 max-w-xs text-sm leading-snug text-ink/75">
          {tagline}
        </p>
        <p className="eyebrow mt-3 text-[10px] text-coral-deep">
          {d.roster.viewProfile} →
        </p>
      </div>

      {/* Collapsed strip face — rotated label (decorative duplicate) */}
      {collapsible && (
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-5 flex justify-center transition-opacity duration-300 ${
            active ? "opacity-0" : "opacity-100"
          }`}
        >
          <span className="rotate-180 font-display text-xl font-medium tracking-tight text-coral-deep [writing-mode:vertical-rl]">
            {talent.name}
          </span>
        </span>
      )}

      <button
        type="button"
        onClick={() => onOpen(talent)}
        aria-haspopup="dialog"
        className="absolute inset-0"
      >
        <span className="sr-only">
          {d.roster.viewProfile} — {talent.name}
        </span>
      </button>
    </article>
  );
}

export function Hero() {
  const { d } = useI18n();
  const [profile, setProfile] = useState<Talent | null>(null);
  const [order, setOrder] = useState(talents);
  const [activeSlug, setActiveSlug] = useState(talents[0].slug);
  const tickerItems = [...d.hero.trust, ...d.hero.trust, ...d.hero.trust];

  // Reshuffle per page load. Runs post-mount so the statically exported
  // HTML still hydrates cleanly; the swap lands inside the pre-reveal
  // window of the panels' wipe animation.
  useEffect(() => {
    const shuffled = [...talents];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setOrder(shuffled);
    setActiveSlug(shuffled[0].slug);
  }, []);

  const langCount = new Set(talents.flatMap((t) => t.languages)).size;
  // Every value here is derived from the data file or a verifiable
  // property — never an invented figure (spec §12).
  const stats = [
    { value: String(talents.length), label: d.hero.stats.talents },
    { value: String(allCategories.length), label: d.hero.stats.categories },
    { value: String(langCount), label: d.hero.stats.languages },
    { value: "100%", label: d.hero.stats.disclosed },
  ];

  return (
    <section id="top" className="pt-24 md:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-9">
            <p
              className="eyebrow flex animate-fade-up items-center gap-3 text-coral-deep"
              style={delay(0)}
            >
              <span className="h-px w-8 bg-coral" aria-hidden="true" />
              {d.hero.eyebrow}
            </p>

            {/* Sans line + serif red line (Velari's mixed headline);
                each reveals through an overflow mask. */}
            <h1 className="mt-5 text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.04]">
              <span className="-my-[0.1em] block overflow-hidden py-[0.1em]">
                <span
                  className="block animate-rise font-body font-extrabold tracking-[-0.03em]"
                  style={delay(0.08)}
                >
                  {d.hero.headline1}
                </span>
              </span>
              <span className="-my-[0.1em] block overflow-hidden py-[0.1em]">
                <span
                  className="block animate-rise font-display font-medium tracking-[-0.01em] text-coral"
                  style={delay(0.22)}
                >
                  {d.hero.headline2}
                </span>
              </span>
            </h1>
          </div>

          <p
            className="max-w-md animate-fade-up self-end text-sm leading-relaxed text-ink/70 lg:col-span-3 lg:pb-2"
            style={delay(0.45)}
          >
            {d.hero.sub}
          </p>
        </div>

        <div className="mt-10 grid gap-10 md:mt-12 lg:grid-cols-12 lg:gap-8">
          {/* Left rail — CTAs + honest stats (Velari's scouted column) */}
          <div className="lg:col-span-3">
            <div
              className="flex animate-fade-up flex-col gap-3"
              style={delay(0.5)}
            >
              <a href="#contact" className="btn-primary">
                {d.hero.ctaPrimary}
              </a>
              <a href="#talent" className="btn-outline">
                {d.hero.ctaSecondary}
              </a>
            </div>

            <dl className="mt-8 hidden lg:block">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className="flex animate-fade-up items-baseline gap-4 border-t border-sand/50 py-3.5"
                  style={delay(0.6 + i * 0.08)}
                >
                  <dt className="order-2 text-xs leading-snug text-ink/70">
                    {s.label}
                  </dt>
                  <dd className="order-1 min-w-14 font-display text-3xl font-medium text-coral">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Hover-accordion row: the active panel holds the featured
              width, siblings collapse to vertical strips */}
          <div className="hidden h-[540px] gap-3 lg:col-span-9 lg:flex">
            {order.map((t, i) => (
              <HeroPanel
                key={t.slug}
                talent={t}
                at={0.4 + i * 0.12}
                active={t.slug === activeSlug}
                collapsible
                eager
                priority={i === 0}
                onOpen={setProfile}
                onActivate={() => setActiveSlug(t.slug)}
              />
            ))}
          </div>

          {/* Mobile / tablet: snap-scroll covers + compact stats.
              min-w-0: without it the scroller's min-content (three
              shrink-0 cards) widens this grid item past the viewport. */}
          <div className="min-w-0 lg:hidden">
            <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {order.slice(0, 3).map((t, i) => (
                <HeroPanel
                  key={t.slug}
                  talent={t}
                  at={0.4 + i * 0.14}
                  active
                  eager={i === 0}
                  priority={i === 0}
                  onOpen={setProfile}
                  className="aspect-[3/4] w-[74vw] max-w-[300px] shrink-0 snap-center"
                />
              ))}
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-x-8">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="flex items-baseline gap-3 border-t border-sand/50 py-3"
                >
                  <dt className="order-2 text-xs leading-snug text-ink/70">
                    {s.label}
                  </dt>
                  <dd className="order-1 min-w-12 font-display text-2xl font-medium text-coral">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Trust strip as a slow ticker; the duplicate track is decorative,
          reduced-motion leaves it static. */}
      <div
        className="mt-12 animate-fade-up overflow-hidden border-y border-sand/50 md:mt-16"
        style={delay(0.9)}
      >
        <div className="flex w-max animate-marquee py-3.5">
          {[false, true].map((decorative) => (
            <div
              key={String(decorative)}
              aria-hidden={decorative || undefined}
              className="flex items-center"
            >
              {tickerItems.map((t, i) => (
                <span
                  key={`${t}-${i}`}
                  className="eyebrow mr-10 flex items-center gap-2 text-[10px] text-ink/60"
                >
                  <span
                    className="h-1 w-1 rounded-full bg-coral"
                    aria-hidden="true"
                  />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <TalentModal talent={profile} onClose={() => setProfile(null)} />
    </section>
  );
}
