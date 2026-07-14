"use client";

import { useEffect, useRef } from "react";
import type { Talent } from "@/data/talents";
import { useI18n } from "@/lib/i18n";
import { waLink } from "@/lib/site";
import { Seal } from "./Seal";

export function TalentModal({
  talent,
  onClose,
}: {
  talent: Talent | null;
  onClose: () => void;
}) {
  const { d, lang } = useI18n();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!talent) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [talent, onClose]);

  if (!talent) return null;

  const tagline = lang === "id" ? talent.tagline_id : talent.tagline_en;
  const bio = lang === "id" ? talent.bio_id : talent.bio_en;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="talent-modal-name"
      className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
    >
      <button
        type="button"
        aria-label={d.a11y.closeProfile}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/70 backdrop-blur-sm"
      />
      <div className="relative max-h-[92dvh] w-full overflow-y-auto bg-paper shadow-2xl sm:max-w-3xl">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={d.a11y.closeProfile}
          className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-paper/90 text-lg leading-none shadow-sm backdrop-blur"
        >
          <span aria-hidden="true">✕</span>
        </button>

        <div className="grid sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="relative aspect-[3/4] sm:aspect-auto sm:min-h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={talent.portrait}
              alt={d.a11y.portraitAlt(talent.name)}
              width={900}
              height={1200}
              className="h-full w-full object-cover"
            />
            <span className="eyebrow absolute left-3 top-3 bg-paper/85 px-2 py-1 text-[9px] text-ink/80 backdrop-blur-sm">
              {d.roster.virtualPersona}
            </span>
            <Seal className="absolute bottom-3 right-3 h-16 w-16 -rotate-12 text-coral-deep drop-shadow-sm" />
          </div>

          <div className="relative p-6 sm:p-8">
            <p className="eyebrow text-[10px] text-ink/50">
              {talent.location} ·{" "}
              {talent.languages.map((l) => l.toUpperCase()).join(" / ")}
            </p>
            <h3
              id="talent-modal-name"
              className="mt-2 pr-16 font-display text-4xl font-medium leading-none tracking-tight"
            >
              {talent.name}
            </h3>
            <p className="mt-2 text-ink/60">{tagline}</p>
            <p className="mt-5 text-sm leading-relaxed text-ink/75">{bio}</p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {talent.categories.map((c) => (
                <span
                  key={c}
                  className="eyebrow border border-sand/80 px-2.5 py-1 text-[9px] text-ink/60"
                >
                  {d.categories[c] ?? c}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm text-ink/60">
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${
                  talent.available ? "bg-[#2e7d54]" : "bg-sand"
                }`}
              />
              {talent.available ? d.roster.available : d.roster.booked}
            </div>

            <a
              href={waLink(d.roster.waPrefill(talent.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-7 w-full sm:w-auto"
            >
              {d.roster.bookTalent(talent.name)}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
