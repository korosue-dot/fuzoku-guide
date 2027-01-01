export const SITE_URL = "https://guide.rxr.jp";
export const SITE_NAME = "Japan Adult Venue Guide for Foreigners";
export const SITE_DESCRIPTION =
  "Which adult entertainment venues in Japan accept foreign customers? Search soaplands, delivery health, store health and sensual massage by city, with foreigner acceptance, English support, ID requirements, prices, verification dates and official sources. 18+ only.";

export function jsonLd(data: Record<string, unknown>) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}
