"use client";

// Unobtrusive floating WhatsApp entry point, mobile only (spec §6.11).

import { useI18n } from "@/lib/i18n";
import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppFloat() {
  const { d } = useI18n();
  return (
    <a
      href={waLink(d.ctaBand.waPrefill)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={d.a11y.whatsappFloating}
      className="fixed bottom-4 right-4 z-40 grid h-12 w-12 place-items-center rounded-full border border-cream/20 bg-forest text-cream shadow-[0_8px_24px_rgba(0,0,0,0.6)] transition-transform hover:scale-105 sm:hidden"
    >
      <WhatsAppIcon className="h-5 w-5" />
    </a>
  );
}
