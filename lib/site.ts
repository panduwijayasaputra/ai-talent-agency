// Central place for every value that is still an open decision (spec §14).
// Swap these once the real brand name, contacts, and endpoints exist.

// PLACEHOLDER — working brand name only, final name TBD
export const BRAND = "KURASI";

// PLACEHOLDER — WhatsApp business number (digits only, country code first)
export const WHATSAPP_NUMBER = "6281234567890";

// PLACEHOLDER — contact email
export const CONTACT_EMAIL = "hello@example.com";

// PLACEHOLDER — Formspree/Getform-style endpoint. Empty = forms fall back
// to composing a WhatsApp message (dominant B2B channel in Indonesia).
export const FORM_ENDPOINT = "";

export const SITE_URL = "https://example.com"; // PLACEHOLDER — final domain TBD

export function waLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
