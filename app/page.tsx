import HomeContent from "@/components/HomeContent";
import { cities } from "@/lib/data";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, jsonLd } from "@/lib/seo";
import { getVenues } from "@/lib/venues";

export const revalidate = 3600;

export default async function HomePage() {
  const { venues, source } = await getVenues();
  const real = venues.filter((v) => !v.isSample);
  const cityName = (slug: string) => cities.find((c) => c.slug === slug)?.nameEn ?? slug;
  const structured = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: ["en", "ja", "zh-CN", "zh-TW", "hi", "vi"],
        isAccessibleForFree: true,
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "guide.rxr.jp",
        url: SITE_URL,
      },
      {
        "@type": "ItemList",
        name: "Adult entertainment venues in Japan and foreigner acceptance",
        numberOfItems: real.length,
        itemListElement: real.map((v, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: `${v.name} (${cityName(v.citySlug)})`,
          url: `${SITE_URL}/venues/${v.id}`,
        })),
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />
      <HomeContent venues={venues} source={source} />
    </>
  );
}
