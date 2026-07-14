"use client";

// Final CTA band (spec §4.12) + the lead form. Until FORM_ENDPOINT exists,
// submission composes a prefilled WhatsApp message — the dominant B2B
// channel in Indonesia (spec §3, §10).

import { useState, type FormEvent } from "react";
import { useI18n } from "@/lib/i18n";
import { FORM_ENDPOINT, waLink } from "@/lib/site";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function CTABand() {
  const { d } = useI18n();
  const [sent, setSent] = useState(false);
  const f = d.ctaBand.form;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (FORM_ENDPOINT) {
      await fetch(FORM_ENDPOINT, { method: "POST", body: data });
      setSent(true);
      return;
    }
    const lines = [
      f.title,
      `${f.name}: ${data.get("name")}`,
      `${f.brand}: ${data.get("brand")}`,
      `${f.whatsapp}: ${data.get("whatsapp")}`,
      `${f.sell}: ${data.get("sell")}`,
      `${f.budget}: ${data.get("budget")}`,
      `${f.message}: ${data.get("message") || "—"}`,
    ];
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
    setSent(true);
  }

  const inputCls =
    "w-full border border-sand/60 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-ink/60 focus:outline-none";
  const labelCls = "block text-xs font-medium text-ink/70";

  return (
    <section id="contact" className="bg-forest py-20 text-cream md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <h2 className="max-w-md font-display text-[clamp(2rem,4.5vw,3.4rem)] font-medium leading-[1.05] tracking-[-0.01em]">
            {d.ctaBand.headline}
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-cream/70">
            {d.ctaBand.sub}
          </p>
          <a
            href={waLink(d.ctaBand.waPrefill)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-light mt-8"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {d.ctaBand.whatsapp}
          </a>
        </Reveal>

        <Reveal delay={140}>
          <form
            onSubmit={onSubmit}
            className="border border-sand/60 bg-panel p-6 text-ink sm:p-8"
          >
            <h3 className="font-display text-2xl font-medium">{f.title}</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className={labelCls}>
                {f.name}
                <input name="name" required className={`mt-1.5 ${inputCls}`} />
              </label>
              <label className={labelCls}>
                {f.brand}
                <input name="brand" required className={`mt-1.5 ${inputCls}`} />
              </label>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className={labelCls}>
                {f.whatsapp}
                <input
                  name="whatsapp"
                  type="tel"
                  required
                  className={`mt-1.5 ${inputCls}`}
                />
              </label>
              <label className={labelCls}>
                {f.budget}
                <select name="budget" className={`mt-1.5 ${inputCls}`}>
                  {f.budgetOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
            </div>
            <label className={`mt-4 ${labelCls}`}>
              {f.sell}
              <input name="sell" required className={`mt-1.5 ${inputCls}`} />
            </label>
            <label className={`mt-4 ${labelCls}`}>
              {f.message}
              <textarea name="message" rows={3} className={`mt-1.5 ${inputCls}`} />
            </label>
            <button type="submit" className="btn-primary mt-6 w-full">
              {f.submit}
            </button>
            <p aria-live="polite" className="mt-3 min-h-4 text-center text-xs text-ink/55">
              {sent ? f.sent : f.privacy}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
