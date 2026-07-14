"use client";

// Client shell: wraps every section in the i18n provider (spec §9).
// Section order follows spec §4.

import { I18nProvider, useI18n } from "@/lib/i18n";
import { CaseStudy } from "./CaseStudy";
import { Creators } from "./Creators";
import { CTABand } from "./CTABand";
import { Deliverables } from "./Deliverables";
import { FAQ } from "./FAQ";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { HowItWorks } from "./HowItWorks";
import { Pricing } from "./Pricing";
import { Problem } from "./Problem";
import { Roster } from "./Roster";
import { Standards } from "./Standards";
import { WhatsAppFloat } from "./WhatsAppFloat";

function SkipLink() {
  const { d } = useI18n();
  return (
    <a
      href="#main"
      className="sr-only z-[80] bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
    >
      {d.a11y.skipToContent}
    </a>
  );
}

export default function Landing() {
  return (
    <I18nProvider>
      <SkipLink />
      <Header />
      <main id="main">
        <Hero />
        <Problem />
        <Roster />
        <Standards />
        <HowItWorks />
        <Deliverables />
        <Pricing />
        <CaseStudy />
        <Creators />
        <FAQ />
        <CTABand />
      </main>
      <Footer />
      <WhatsAppFloat />
    </I18nProvider>
  );
}
