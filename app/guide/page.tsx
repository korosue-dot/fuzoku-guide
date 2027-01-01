import type { Metadata } from "next";
import GuideContent from "@/components/GuideContent";
import { SITE_URL, jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "First-time guide: using adult venues in Japan as a foreigner",
  description:
    "How booking, ID checks, payment, etiquette, consent, cancellation and scam avoidance work at adult entertainment venues in Japan for foreign visitors. 18+ only.",
  alternates: { canonical: "/guide" },
  openGraph: {
    title: "First-time guide: using adult venues in Japan as a foreigner",
    description:
      "Booking flow, ID, payment, etiquette and warnings for foreign visitors using adult venues in Japan.",
    url: `${SITE_URL}/guide`,
    type: "article",
  },
};

const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can foreigners use adult entertainment venues in Japan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Some venues accept foreign customers and some do not. This guide lists venues by city and shows whether foreigner acceptance is confirmed on the official website, verified directly, or still unverified, with the check date and source.",
      },
    },
    {
      "@type": "Question",
      name: "What ID do foreigners need at adult venues in Japan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Venues are strictly 18+. Bring photo ID; for visitors to Japan a passport is the safest option. Requirements vary by venue, so check the official source before visiting.",
      },
    },
    {
      "@type": "Question",
      name: "How can I avoid scams and overcharging?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Book through the venue's official website or phone number, confirm the total price including nomination, transport and card fees before starting, and avoid street touts who quote prices that differ from the official list.",
      },
    },
    {
      "@type": "Question",
      name: "What does 'Unverified' mean on this site?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Unverified means the venue's official website did not explicitly state its policy for foreign customers as of the check date. Do not assume foreign customers are accepted; confirm with the venue first.",
      },
    },
  ],
};

export default function GuidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faq)} />
      <GuideContent />
    </>
  );
}
