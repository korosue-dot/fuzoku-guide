import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Returns a Supabase client when the public env vars are configured,
 * otherwise null so the site can fall back to local sample data.
 * Env vars point at the existing shared Supabase project "Approach AI";
 * this site's tables live in the dedicated `site_all` Postgres schema
 * (which must be added to the project's exposed schemas in API settings).
 * Only the anon (public) key is used here. The service-role key must
 * never be exposed client-side — it bypasses Row Level Security.
 */
export function getSupabaseClient(): SupabaseClient<any, any, "site_all"> | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  return createClient(url, anonKey, {
    db: { schema: "site_all" },
  });
}

export const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);
