"use client";

import { useI18n } from "@/lib/i18n";
import { BRAND, CONTACT_EMAIL } from "@/lib/site";

export function Footer() {
  const { d } = useI18n();
  return (
    <footer className="border-t border-sand/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <p className="font-display text-xl font-semibold tracking-tight">
              {BRAND}
              <span className="text-coral-deep">.</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/60">
              {d.footer.tagline}
            </p>
            <p className="eyebrow mt-4 text-[10px] text-ink/45">
              {d.footer.location}
            </p>
          </div>

          <div className="flex gap-16 text-sm">
            <ul className="space-y-2.5">
              <li>
                {/* PLACEHOLDER email (spec §14) */}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-ink/70 hover:text-ink">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                {/* PLACEHOLDER social links (spec §14) */}
                <a href="#" className="text-ink/70 hover:text-ink">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="text-ink/70 hover:text-ink">
                  TikTok
                </a>
              </li>
            </ul>
            <ul className="space-y-2.5">
              <li>
                <a href="#" className="text-ink/70 hover:text-ink">
                  {d.footer.privacy}
                </a>
              </li>
              <li>
                <a href="#" className="text-ink/70 hover:text-ink">
                  {d.footer.terms}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 space-y-2 border-t border-sand/40 pt-6 text-xs text-ink/50">
          <p className="italic">{d.footer.transparency}</p>
          <p>
            © 2026 {BRAND}. {d.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
