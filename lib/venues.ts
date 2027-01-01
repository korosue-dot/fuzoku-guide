import { sampleVenues } from "./data";
import { getSupabaseClient } from "./supabase";
import type { Venue } from "./types";

/**
 * Loads published venues from Supabase when configured.
 * Falls back to clearly-labeled local sample data when env vars are
 * absent or the query fails, so the prototype always renders.
 */
export async function getVenues(): Promise<{ venues: Venue[]; source: "supabase" | "sample" }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { venues: sampleVenues, source: "sample" };

  const data: Record<string, unknown>[] = [];
  for (let from = 0; ; from += 1000) {
    const { data: page, error } = await supabase
      .from("venues")
      .select(
        "id, name, area, is_sample, foreigner_acceptance, english_support, id_requirements, price_range, reservation_method, payment_methods, official_url, nearest_station, hours, notes, cities(slug), categories(slug), verifications(status, last_verified_at, source)",
      )
      .eq("is_published", true)
      .order("name")
      .order("last_verified_at", { foreignTable: "verifications", ascending: false })
      .range(from, from + 999);
    if (error || !page) break;
    data.push(...(page as Record<string, unknown>[]));
    if (page.length < 1000) break;
  }

  if (data.length === 0) {
    return { venues: sampleVenues, source: "sample" };
  }

  const venues: Venue[] = data.map((row: Record<string, unknown>) => {
    const city = row.cities as { slug?: string } | null;
    const category = row.categories as { slug?: string } | null;
    const verifications = (row.verifications as Array<Record<string, unknown>> | null) ?? [];
    const latest = verifications[0];
    return {
      id: String(row.id),
      name: String(row.name),
      citySlug: city?.slug ?? "",
      area: String(row.area ?? ""),
      categorySlug: category?.slug ?? "",
      isSample: Boolean(row.is_sample),
      foreignerAcceptance: (row.foreigner_acceptance as Venue["foreignerAcceptance"]) ?? "unknown",
      verificationStatus: (latest?.status as Venue["verificationStatus"]) ?? "unverified",
      englishSupport: (row.english_support as Venue["englishSupport"]) ?? "unknown",
      idRequirements: String(row.id_requirements ?? "To be confirmed"),
      priceRange: String(row.price_range ?? "—"),
      reservationMethod: String(row.reservation_method ?? "To be confirmed"),
      paymentMethods: (row.payment_methods as string[]) ?? [],
      officialUrl: (row.official_url as string | null) ?? null,
      nearestStation: String(row.nearest_station ?? ""),
      hours: String(row.hours ?? ""),
      lastVerifiedAt: (latest?.last_verified_at as string | null) ?? null,
      verificationSource: (latest?.source as string | null) ?? null,
      notes: String(row.notes ?? ""),
    };
  });

  return { venues, source: "supabase" };
}

export async function getVenue(id: string): Promise<Venue | null> {
  const { venues } = await getVenues();
  return venues.find((v) => v.id === id) ?? null;
}
