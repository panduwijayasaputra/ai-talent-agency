"use client";

// For creators (spec §4.10) — deliberately quieter than brand sections.
// The application composes a WhatsApp message until a form endpoint exists.

import { useState, type FormEvent } from "react";
import { useI18n } from "@/lib/i18n";
import { waLink } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Creators() {
  const { d } = useI18n();
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      d.creators.cta,
      `${d.creators.form.name}: ${f.get("name")}`,
      `${d.creators.form.persona}: ${f.get("persona")}`,
      `${d.creators.form.links}: ${f.get("links")}`,
      `${d.creators.form.contact}: ${f.get("contact")}`,
    ];
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
    setSent(true);
  }

  const inputCls =
    "w-full border border-sand/80 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-ink/50 focus:outline-none";

  return (
    <section className="bg-forest py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHead eyebrow={d.creators.eyebrow} headline={d.creators.headline} />
          <ul className="mt-7 space-y-3">
            {d.creators.bullets.map((b) => (
              <li key={b} className="flex items-baseline gap-3 text-sm text-ink/75">
                <span aria-hidden="true" className="h-px w-5 shrink-0 translate-y-[-3px] bg-coral-deep" />
                {b}
              </li>
            ))}
          </ul>
        </div>

        <Reveal delay={120}>
          <form
            onSubmit={onSubmit}
            className="border border-sand/70 bg-panel p-6 sm:p-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs font-medium text-ink/70">
                {d.creators.form.name}
                <input name="name" required className={`mt-1.5 ${inputCls}`} />
              </label>
              <label className="block text-xs font-medium text-ink/70">
                {d.creators.form.persona}
                <input name="persona" required className={`mt-1.5 ${inputCls}`} />
              </label>
            </div>
            <label className="mt-4 block text-xs font-medium text-ink/70">
              {d.creators.form.links}
              <input name="links" required className={`mt-1.5 ${inputCls}`} />
            </label>
            <label className="mt-4 block text-xs font-medium text-ink/70">
              {d.creators.form.contact}
              <input name="contact" required className={`mt-1.5 ${inputCls}`} />
            </label>
            <button type="submit" className="btn-outline mt-6 w-full">
              {d.creators.form.submit}
            </button>
            <p aria-live="polite" className="mt-3 min-h-4 text-center text-xs text-ink/55">
              {sent ? d.creators.form.sent : ""}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
