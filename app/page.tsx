import Landing from "@/components/Landing";
import id from "@/locales/id";
import { BRAND, SITE_URL } from "@/lib/site";

// Organization + FAQPage structured data (spec §11), built from the default
// (Bahasa Indonesia) locale.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: BRAND, // PLACEHOLDER working name
      url: SITE_URL,
      description: id.meta.description,
      areaServed: "Southeast Asia",
    },
    {
      "@type": "FAQPage",
      mainEntity: id.faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Landing />
    </>
  );
}
