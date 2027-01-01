export type VerificationStatus = "verified" | "official_site" | "portal_declared" | "unverified";
export type EnglishSupport = "full" | "basic" | "none" | "unknown";

export interface City {
  slug: string;
  nameEn: string;
  nameJa: string;
  region: string;
}

export interface Category {
  slug: string;
  nameEn: string;
  nameJa: string;
  group: "store" | "dispatch";
  descriptionEn: string;
}

export interface Venue {
  id: string;
  name: string;
  citySlug: string;
  area: string;
  categorySlug: string;
  isSample: boolean;
  foreignerAcceptance: "accepted" | "not_accepted" | "unknown";
  verificationStatus: VerificationStatus;
  englishSupport: EnglishSupport;
  idRequirements: string;
  priceRange: string;
  reservationMethod: string;
  paymentMethods: string[];
  officialUrl: string | null;
  nearestStation: string;
  hours: string;
  lastVerifiedAt: string | null;
  verificationSource: string | null;
  notes: string;
}
