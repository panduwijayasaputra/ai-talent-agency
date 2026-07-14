"use client";

// Core section (spec §4.4): boutique roster grid with instant client-side
// category filters and the comp-card profile modal.

import { useState } from "react";
import { allCategories, talents, type Talent } from "@/data/talents";
import { useI18n } from "@/lib/i18n";
import { CompCard } from "./CompCard";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";
import { TalentModal } from "./TalentModal";

export function Roster() {
  const { d } = useI18n();
  const [filter, setFilter] = useState<string | null>(null);
  const [active, setActive] = useState<Talent | null>(null);

  const list = filter
    ? talents.filter((t) => t.categories.includes(filter))
    : talents;

  return (
    <section id="talent" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead
          eyebrow={d.roster.eyebrow}
          headline={d.roster.headline}
          sub={d.roster.sub}
        />

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={d.roster.categoriesLabel}>
          {[null, ...allCategories].map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat ?? "all"}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(cat)}
                className={`rounded-[2px] px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
                  isActive
                    ? "bg-ink text-paper"
                    : "border border-sand/80 text-ink/60 hover:border-ink/40 hover:text-ink"
                }`}
              >
                {cat === null ? d.roster.filterAll : d.categories[cat] ?? cat}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 3) * 90}>
              <CompCard talent={t} onOpen={setActive} />
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-center text-xs italic text-ink/50">
          {d.roster.disclosure}
        </p>
      </div>

      <TalentModal talent={active} onClose={() => setActive(null)} />
    </section>
  );
}
