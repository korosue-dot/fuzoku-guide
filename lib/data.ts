import type { Category, City, Venue } from "./types";

export const cities: City[] = [
  { slug: "tokyo", nameEn: "Tokyo", nameJa: "東京", region: "Kanto" },
  { slug: "osaka", nameEn: "Osaka", nameJa: "大阪", region: "Kansai" },
  { slug: "nagoya", nameEn: "Nagoya", nameJa: "名古屋", region: "Chubu" },
  { slug: "fukuoka", nameEn: "Fukuoka", nameJa: "福岡", region: "Kyushu" },
  { slug: "sapporo", nameEn: "Sapporo", nameJa: "札幌", region: "Hokkaido" },
  { slug: "kyoto", nameEn: "Kyoto", nameJa: "京都", region: "Kansai" },
  { slug: "kobe", nameEn: "Kobe", nameJa: "神戸", region: "Kansai" },
  { slug: "hiroshima", nameEn: "Hiroshima", nameJa: "広島", region: "Chugoku" },
  { slug: "sendai", nameEn: "Sendai", nameJa: "仙台", region: "Tohoku" },
  { slug: "okayama", nameEn: "Okayama", nameJa: "岡山", region: "Chugoku" },
  { slug: "yokohama", nameEn: "Yokohama", nameJa: "横浜", region: "Kanto" },
  { slug: "kawasaki", nameEn: "Kawasaki", nameJa: "川崎", region: "Kanto" },
  { slug: "chiba", nameEn: "Chiba", nameJa: "千葉", region: "Kanto" },
  { slug: "saitama", nameEn: "Saitama", nameJa: "さいたま", region: "Kanto" },
  { slug: "shizuoka", nameEn: "Shizuoka", nameJa: "静岡", region: "Chubu" },
  { slug: "niigata", nameEn: "Niigata", nameJa: "新潟", region: "Chubu" },
  { slug: "kanazawa", nameEn: "Kanazawa", nameJa: "金沢", region: "Chubu" },
  { slug: "takamatsu", nameEn: "Takamatsu", nameJa: "高松", region: "Shikoku" },
  { slug: "matsuyama", nameEn: "Matsuyama", nameJa: "松山", region: "Shikoku" },
  { slug: "kumamoto", nameEn: "Kumamoto", nameJa: "熊本", region: "Kyushu" },
  { slug: "kagoshima", nameEn: "Kagoshima", nameJa: "鹿児島", region: "Kyushu" },
  { slug: "naha", nameEn: "Naha", nameJa: "那覇", region: "Okinawa" },
];

export const categories: Category[] = [
  { slug: "soapland", nameEn: "Soapland", nameJa: "ソープランド", group: "store", descriptionEn: "Store-based bathing service. You visit the shop; reception, course and total price should be confirmed before entering." },
  { slug: "store-health", nameEn: "Store Health", nameJa: "店舗型ヘルス", group: "store", descriptionEn: "Store-based service in private rooms. Courses and options vary by shop." },
  { slug: "pin-salon", nameEn: "Pin Salon", nameJa: "ピンサロ", group: "store", descriptionEn: "Short, lower-priced store-based service, usually in semi-private booths." },
  { slug: "image-club", nameEn: "Image Club", nameJa: "イメクラ・オナクラ", group: "store", descriptionEn: "Role-play and costume themed store-based services." },
  { slug: "sm-club", nameEn: "SM Club", nameJa: "SMクラブ", group: "store", descriptionEn: "BDSM-themed services. Boundaries and safety rules must be agreed in advance." },
  { slug: "sensual-massage", nameEn: "Sensual Massage", nameJa: "性感マッサージ", group: "store", descriptionEn: "Massage-focused services. What is included varies widely — check the official menu." },
  { slug: "delivery-health", nameEn: "Delivery Health", nameJa: "デリヘル", group: "dispatch", descriptionEn: "Dispatch service to a hotel or residence. Hotel fees and travel fees may be extra." },
  { slug: "hotel-health", nameEn: "Hotel Health", nameJa: "ホテヘル", group: "dispatch", descriptionEn: "Dispatch service arranged around designated hotels. Confirm who books and pays for the room." },
  { slug: "other-dispatch", nameEn: "Other Dispatch", nameJa: "その他の派遣型", group: "dispatch", descriptionEn: "Other outcall formats. Meeting point, ID checks and total price need advance confirmation." },
];

/**
 * SAMPLE DATA ONLY.
 * These are not real venues and make no claim that any real shop accepts
 * foreign customers. They exist so the design and data model can be reviewed.
 */
export const sampleVenues: Venue[] = [
  ["sample-tokyo-a", "Sample Venue A — Tokyo", "tokyo", "Shinjuku area (sample)", "soapland"],
  ["sample-osaka-a", "Sample Venue B — Osaka", "osaka", "Umeda area (sample)", "delivery-health"],
  ["sample-nagoya-a", "Sample Venue C — Nagoya", "nagoya", "Sakae area (sample)", "store-health"],
  ["sample-fukuoka-a", "Sample Venue D — Fukuoka", "fukuoka", "Nakasu area (sample)", "pin-salon"],
  ["sample-sapporo-a", "Sample Venue E — Sapporo", "sapporo", "Susukino area (sample)", "hotel-health"],
  ["sample-kyoto-a", "Sample Venue F — Kyoto", "kyoto", "Central Kyoto (sample)", "sensual-massage"],
  ["sample-kobe-a", "Sample Venue G — Kobe", "kobe", "Sannomiya area (sample)", "image-club"],
  ["sample-hiroshima-a", "Sample Venue H — Hiroshima", "hiroshima", "Central Hiroshima (sample)", "other-dispatch"],
  ["sample-okayama-a", "Sample Venue I — Okayama", "okayama", "Okayama Station area (sample)", "sm-club"],
  ["sample-sendai-a", "Sample Venue J — Sendai", "sendai", "Central Sendai (sample)", "delivery-health"],
].map(([id, name, citySlug, area, categorySlug]) => ({
  id,
  name,
  citySlug,
  area,
  categorySlug,
  isSample: true,
  foreignerAcceptance: "unknown" as const,
  verificationStatus: "unverified" as const,
  englishSupport: "unknown" as const,
  idRequirements: "To be confirmed (sample)",
  priceRange: "¥— (sample)",
  reservationMethod: "To be confirmed (sample)",
  paymentMethods: ["To be confirmed"],
  officialUrl: null,
  nearestStation: "Sample station",
  hours: "To be confirmed",
  lastVerifiedAt: null,
  verificationSource: null,
  notes: "Sample listing for design review only. Not a real venue.",
}));

export const cityName = (slug: string) =>
  cities.find((c) => c.slug === slug)?.nameEn ?? slug;
export const categoryName = (slug: string) =>
  categories.find((c) => c.slug === slug)?.nameEn ?? slug;
