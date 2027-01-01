import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VenueDetail from "@/components/VenueDetail";
import { categoryName, cityName, sampleVenues } from "@/lib/data";
import { SITE_URL, jsonLd } from "@/lib/seo";
import { getVenue } from "@/lib/venues";

export function generateStaticParams() {
  return sampleVenues.map((v) => ({ id: v.id }));
}

function acceptanceText(v: NonNullable<Awaited<ReturnType<typeof getVenue>>>) {
  if (v.foreignerAcceptance === "accepted")
    return v.verificationStatus === "verified"
      ? "Foreigner acceptance verified directly"
      : "Official website states foreign customers are accepted";
  if (v.foreignerAcceptance === "not_accepted") return "Foreign customers not accepted";
  return "Foreigner acceptance not yet confirmed (unverified)";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const venue = await getVenue(id);
  if (!venue) return { title: "Venue not found" };
  const title = `${venue.name} (${cityName(venue.citySlug)}) — foreigner acceptance, English support, prices`;
  const description = `${venue.name} is a ${categoryName(venue.categorySlug)} in ${cityName(venue.citySlug)}${venue.area ? `, ${venue.area}` : ""}. ${acceptanceText(venue)}${venue.lastVerifiedAt ? ` (checked ${venue.lastVerifiedAt})` : ""}. English support: ${venue.englishSupport}. ${venue.priceRange ? `Prices: ${venue.priceRange}.` : ""} 18+ only.`;
  return {
    title,
    description,
    alternates: { canonical: `/venues/${venue.id}` },
    openGraph: { title, description, url: `${SITE_URL}/venues/${venue.id}`, type: "website" },
    twitter: { card: "summary", title, description },
  };
}

export default async function VenuePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const venue = await getVenue(id);
  if (!venue) notFound();
  const structured = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/venues/${venue.id}#venue`,
        name: venue.name,
        url: `${SITE_URL}/venues/${venue.id}`,
        ...(venue.officialUrl ? { sameAs: [venue.officialUrl] } : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: cityName(venue.citySlug),
          ...(venue.area ? { streetAddress: venue.area } : {}),
          addressCountry: "JP",
        },
        ...(venue.priceRange ? { priceRange: venue.priceRange } : {}),
        ...(venue.hours ? { openingHours: venue.hours } : {}),
        description: `${categoryName(venue.categorySlug)} in ${cityName(venue.citySlug)}. ${acceptanceText(venue)}. English support: ${venue.englishSupport}.`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: cityName(venue.citySlug),
            item: `${SITE_URL}/#venues`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: venue.name,
            item: `${SITE_URL}/venues/${venue.id}`,
          },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />
      <VenueDetail venue={venue} />
    </>
  );
}
