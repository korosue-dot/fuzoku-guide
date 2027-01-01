"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { categories, cities } from "@/lib/data";
import {
  localizeSampleValue,
  localizedArea,
  localizedCategoryName,
  localizedCityName,
  localizedVenueName,
  useI18n,
} from "@/lib/i18n";
import type { Venue } from "@/lib/types";
import { EnglishBadge, VerificationBadge } from "./Badges";

export default function VenueExplorer({ venues }: { venues: Venue[] }) {
  const { lang, t } = useI18n();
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
          const hay = [
            v.name,
            localizedVenueName(v, lang, t),
            v.area,
            localizedArea(v, lang, t),
            localizedCityName(v.citySlug, lang),
            localizedCityName(v.citySlug, "en"),
            localizedCityName(v.citySlug, "ja"),
            localizedCategoryName(v.categorySlug, lang),
            localizedCategoryName(v.categorySlug, "en"),
            localizedCategoryName(v.categorySlug, "ja"),
          ]
            .join(" ")
            .toLowerCase();
          if (!hay.includes(query.toLowerCase())) return false;
        }
        return true;
      }),
    [venues, query, city, category, status, english, lang, t],
  );

  return (
    <section aria-label={t.venuesHeading}>
      <div className="filters">
        <label>
          {t.search}
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
          />
        </label>
        <label>
          {t.city}
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="all">{t.allCities}</option>
            {cities.map((c) => (
              <option key={c.slug} value={c.slug}>
                {localizedCityName(c.slug, lang)}
                {lang !== "ja" ? `（${c.nameJa}）` : ""}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t.category}
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="all">{t.allCategories}</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {localizedCategoryName(c.slug, lang)}
                {lang !== "ja" ? `（${c.nameJa}）` : ""}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t.foreignerAcceptance}
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">{t.anyStatus}</option>
            <option value="verified">{t.verified}</option>
            <option value="official_site">{t.officialSite}</option>
            <option value="portal_declared">{t.portalDeclared}</option>
            <option value="unverified">{t.unverified}</option>
          </select>
        </label>
        <label>
          {t.englishSupport}
          <select value={english} onChange={(e) => setEnglish(e.target.value)}>
            <option value="all">{t.any}</option>
            <option value="full">{t.englishLevelFull}</option>
            <option value="basic">{t.englishLevelBasic}</option>
            <option value="none">{t.englishLevelNone}</option>
            <option value="unknown">{t.englishLevelUnknown}</option>
          </select>
        </label>
      </div>

      <p className="muted">{t.listingsShown(filtered.length)}</p>

      <div className="grid">
        {filtered.map((v) => (
          <article key={v.id} className="card">
            <div className="badge-row">
              {v.isSample && <span className="badge badge-sample">{t.sample}</span>}
              <VerificationBadge status={v.verificationStatus} />
              <EnglishBadge level={v.englishSupport} />
            </div>
            <h3>
              <Link href={`/venues/${v.id}`}>{localizedVenueName(v, lang, t)}</Link>
            </h3>
            <p className="muted">
              {localizedCityName(v.citySlug, lang)} · {localizedArea(v, lang, t)}
            </p>
            <p>
              {localizedCategoryName(v.categorySlug, lang)} ·{" "}
              {localizeSampleValue(v.priceRange, t)}
            </p>
            <dl className="facts">
              <div>
                <dt>{t.idRequired}</dt>
                <dd>{localizeSampleValue(v.idRequirements, t)}</dd>
              </div>
              <div>
                <dt>{t.reservation}</dt>
                <dd>{localizeSampleValue(v.reservationMethod, t)}</dd>
              </div>
              <div>
                <dt>{t.lastChecked}</dt>
                <dd>{v.lastVerifiedAt ?? t.notYetChecked}</dd>
              </div>
              <div>
                <dt>{t.source}</dt>
                <dd>{v.verificationSource ?? "—"}</dd>
              </div>
            </dl>
            <Link className="text-link" href={`/venues/${v.id}`}>
              {t.viewDetails}
            </Link>
          </article>
        ))}
      </div>
      {filtered.length === 0 && <p className="empty">{t.noResults}</p>}
    </section>
  );
}
