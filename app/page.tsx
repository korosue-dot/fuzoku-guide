import Link from "next/link";
import VenueExplorer from "@/components/VenueExplorer";
import { categories, cities } from "@/lib/data";
import { getVenues } from "@/lib/venues";

export const revalidate = 3600;

export default async function HomePage() {
  const { venues, source } = await getVenues();

  return (
    <>
      <section className="hero">
        <p className="eyebrow">For foreign men visiting or living in Japan · 18+</p>
        <h1>Which adult venues in Japan actually accept foreign customers?</h1>
        <p className="lead">
          Search by city and venue type, and check foreigner acceptance,
          English support, ID requirements and total-price guidance — each
          listing shows how it was verified, when it was last checked, and
          the source.
        </p>
        <p className="notice">
          Prototype notice: listings below are <strong>sample data</strong> for
          design review ({source === "supabase" ? "loaded from Supabase" : "local sample data — Supabase not connected yet"}).
          No real shop is listed yet.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#venues">Search venues</a>
          <Link className="button" href="/guide">Read the first-time guide</Link>
        </div>
      </section>

      <section id="venues" className="section">
        <h2>Venues 店舗を探す</h2>
        <VenueExplorer venues={venues} />
      </section>

      <section className="section">
        <h2>How verification works 確認方法</h2>
        <div className="grid three">
          <article className="card">
            <span className="badge badge-verified">✓ Verified</span>
            <p>Foreigner acceptance confirmed directly with the venue or an authoritative source, with the check date recorded.</p>
          </article>
          <article className="card">
            <span className="badge badge-official_site">Official site states</span>
            <p>The venue&apos;s official website states its policy for foreign customers. Not yet confirmed directly.</p>
          </article>
          <article className="card">
            <span className="badge badge-unverified">Unverified</span>
            <p>Policy unknown. Do not assume foreign customers are accepted — check the official source first.</p>
          </article>
        </div>
      </section>

      <section id="cities" className="section">
        <h2>Cities 都市</h2>
        <div className="chip-row">
          {cities.map((c) => (
            <span key={c.slug} className="chip">{c.nameEn}（{c.nameJa}）· {c.region}</span>
          ))}
        </div>
        <p className="muted">Nationwide coverage is planned, starting with major cities and Okayama.</p>
      </section>

      <section id="categories" className="section">
        <h2>Categories 業種</h2>
        <h3>Store-based 店舗型</h3>
        <div className="grid three">
          {categories.filter((c) => c.group === "store").map((c) => (
            <article key={c.slug} className="card">
              <h4>{c.nameEn} <span className="muted">{c.nameJa}</span></h4>
              <p>{c.descriptionEn}</p>
            </article>
          ))}
        </div>
        <h3>Dispatch 派遣型</h3>
        <div className="grid three">
          {categories.filter((c) => c.group === "dispatch").map((c) => (
            <article key={c.slug} className="card">
              <h4>{c.nameEn} <span className="muted">{c.nameJa}</span></h4>
              <p>{c.descriptionEn}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
