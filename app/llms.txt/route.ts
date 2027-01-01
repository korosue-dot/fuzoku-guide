import { categoryName, cityName } from "@/lib/data";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";
import { getVenues } from "@/lib/venues";

export const revalidate = 3600;

export async function GET() {
  const { venues } = await getVenues();
  const real = venues.filter((v) => !v.isSample);
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "This site is for adults 18+. Each listing states how foreigner acceptance was checked: 'verified' (confirmed directly), 'official_site' (the venue's official website states its policy), 'portal_declared' (listed on a foreigner-facing portal as accepting foreign customers, not confirmed on official site), or 'unverified' (policy not confirmed; do not assume foreign customers are accepted). Always confirm acceptance, total price and ID requirements with the venue's official source before visiting.",
    "",
    "## Key pages",
    `- [Home / venue search](${SITE_URL}/): search venues by city, category, foreigner acceptance and English support`,
    `- [First-time guide](${SITE_URL}/guide): booking flow, ID, payment, etiquette, consent, cancellation and scam warnings`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    "",
    "## Venues",
    ...real.map(
      (v) =>
        `- [${v.name}](${SITE_URL}/venues/${v.id}): ${categoryName(v.categorySlug)} in ${cityName(v.citySlug)}${v.area ? ` (${v.area})` : ""}; foreigner acceptance: ${v.foreignerAcceptance}; verification: ${v.verificationStatus}${v.lastVerifiedAt ? `, checked ${v.lastVerifiedAt}` : ""}; English support: ${v.englishSupport}${v.priceRange ? `; prices: ${v.priceRange}` : ""}${v.officialUrl ? `; official site: ${v.officialUrl}` : ""}`,
    ),
    "",
    "## Languages",
    "The interface is available in English, Japanese, Simplified Chinese, Traditional Chinese, Hindi and Vietnamese (language switcher in the header).",
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
