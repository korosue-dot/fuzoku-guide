"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { categories, categoryName, cities, cityName } from "@/lib/data";
import type { Venue } from "@/lib/types";
import { EnglishBadge, VerificationBadge } from "./Badges";

export default function VenueExplorer({ venues }: { venues: Venue[] }) {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("all");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [english, setEnglish] = useState("all");

  const filtered = useMemo(
    () =>
      venues.filter((v) => {
        if (city !== "all" && v.citySlug !== city) return false;
        if (category !== "all" && v.categorySlug !== category) return false;
        if (status !== "all" && v.verificationStatus !== status) return false;
        if (english !== "all" && v.englishSupport !== english) return false;
        if (query) {
          const hay = `${v.name} ${v.area} ${cityName(v.citySlug)} ${categoryName(v.categorySlug)}`.toLowerCase();
          if (!hay.includes(query.toLowerCase())) return false;
        }
        return true;
      }),
    [venues, query, city, category, status, english],
  );

  return (
    <section aria-label="Venue search">
      <div className="filters">
        <label>
          Search
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Area, city, type…" />
        </label>
        <label>
          City 都市
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="all">All cities</option>
            {cities.map((c) => (
              <option key={c.slug} value={c.slug}>{c.nameEn}（{c.nameJa}）</option>
            ))}
          </select>
        </label>
        <label>
          Category 業種
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>{c.nameEn}（{c.nameJa}）</option>
            ))}
          </select>
        </label>
        <label>
          Foreigner acceptance
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">Any status</option>
            <option value="verified">Verified</option>
            <option value="official_site">Official site states</option>
            <option value="unverified">Unverified</option>
          </select>
        </label>
        <label>
          English support
          <select value={english} onChange={(e) => setEnglish(e.target.value)}>
            <option value="all">Any</option>
            <option value="full">Full</option>
            <option value="basic">Basic</option>
            <option value="none">None</option>
            <option value="unknown">Unknown</option>
          </select>
        </label>
      </div>

      <p className="muted">{filtered.length} listing(s) shown. Sample listings are marked and are not real venues.</p>

      <div className="grid">
        {filtered.map((v) => (
          <article key={v.id} className="card">
            <div className="badge-row">
              {v.isSample && <span className="badge badge-sample">Sample</span>}
              <VerificationBadge status={v.verificationStatus} />
              <EnglishBadge level={v.englishSupport} />
            </div>
            <h3><Link href={`/venues/${v.id}`}>{v.name}</Link></h3>
            <p className="muted">{cityName(v.citySlug)} · {v.area}</p>
            <p>{categoryName(v.categorySlug)} · {v.priceRange}</p>
            <dl className="facts">
              <div><dt>ID required</dt><dd>{v.idRequirements}</dd></div>
              <div><dt>Reservation</dt><dd>{v.reservationMethod}</dd></div>
              <div><dt>Last checked</dt><dd>{v.lastVerifiedAt ?? "Not yet checked"}</dd></div>
              <div><dt>Source</dt><dd>{v.verificationSource ?? "—"}</dd></div>
            </dl>
            <Link className="text-link" href={`/venues/${v.id}`}>View details →</Link>
          </article>
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="empty">No listings match these filters yet. Verified listings will appear here once shops are checked against official sources.</p>
      )}
    </section>
  );
}
