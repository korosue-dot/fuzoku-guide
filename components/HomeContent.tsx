"use client";

import Link from "next/link";
import VenueExplorer from "@/components/VenueExplorer";
import { categories, cities } from "@/lib/data";
import {
  localizedCategoryDescription,
  localizedCategoryName,
  localizedCityName,
  localizedRegionName,
  useI18n,
} from "@/lib/i18n";
import type { Venue } from "@/lib/types";

export default function HomeContent({
  venues,
  source,
}: {
  venues: Venue[];
  source: "supabase" | "sample";
}) {
  const { lang, t } = useI18n();

  return (
    <>
      <section className="hero">
        <p className="eyebrow">{t.heroEyebrow}</p>
        <h1>{t.heroTitle}</h1>
        <p className="lead">{t.heroLead}</p>
        <p className="notice">
          {source === "supabase" ? t.heroNoticeSupabase : t.heroNoticeSample}
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#venues">
            {t.heroSearch}
          </a>
          <Link className="button" href="/guide">
            {t.heroGuide}
          </Link>
        </div>
      </section>

      <section id="venues" className="section">
        <h2>{t.venuesHeading}</h2>
        <VenueExplorer venues={venues} />
      </section>

      <section className="section">
        <h2>{t.verificationHeading}</h2>
        <div className="grid three">
          <article className="card">
            <span className="badge badge-verified">{t.verified}</span>
            <p>{t.verifiedDesc}</p>
          </article>
          <article className="card">
            <span className="badge badge-official_site">{t.officialSite}</span>
            <p>{t.officialSiteDesc}</p>
          </article>
          <article className="card">
            <span className="badge badge-portal_declared">{t.portalDeclared}</span>
            <p>{t.portalDeclaredDesc}</p>
          </article>
          <article className="card">
            <span className="badge badge-unverified">{t.unverified}</span>
            <p>{t.unverifiedDesc}</p>
          </article>
        </div>
      </section>

      <section id="cities" className="section">
        <h2>{t.citiesHeading}</h2>
        <div className="chip-row">
          {cities.map((c) => (
            <span key={c.slug} className="chip">
              {localizedCityName(c.slug, lang)}
              {lang !== "ja" ? `（${c.nameJa}）` : ""} ·{" "}
              {localizedRegionName(c.region, lang)}
            </span>
          ))}
        </div>
        <p className="muted">{t.citiesNote}</p>
      </section>

      <section id="categories" className="section">
        <h2>{t.categoriesHeading}</h2>
        <h3>{t.storeBased}</h3>
        <div className="grid three">
          {categories
            .filter((c) => c.group === "store")
            .map((c) => (
              <article key={c.slug} className="card">
                <h4>
                  {localizedCategoryName(c.slug, lang)}{" "}
                  {lang !== "ja" && <span className="muted">{c.nameJa}</span>}
                </h4>
                <p>{localizedCategoryDescription(c.slug, lang)}</p>
              </article>
            ))}
        </div>
        <h3>{t.dispatch}</h3>
        <div className="grid three">
          {categories
            .filter((c) => c.group === "dispatch")
            .map((c) => (
              <article key={c.slug} className="card">
                <h4>
                  {localizedCategoryName(c.slug, lang)}{" "}
                  {lang !== "ja" && <span className="muted">{c.nameJa}</span>}
                </h4>
                <p>{localizedCategoryDescription(c.slug, lang)}</p>
              </article>
            ))}
        </div>
      </section>
    </>
  );
}
