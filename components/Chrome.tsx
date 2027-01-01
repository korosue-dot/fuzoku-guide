"use client";

import Link from "next/link";
import { LANGUAGES, useI18n, type Lang } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();
  return (
    <label className="lang-switcher">
      <span className="sr-only">{t.language}</span>
      <select
        aria-label={t.language}
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code}>
            {l.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function SiteHeader() {
  const { t } = useI18n();
  return (
    <header className="site-header">
      <Link href="/" className="logo">
        {t.logo} <span>{t.logoSub}</span>
      </Link>
      <nav>
        <Link href="/#cities">{t.navCities}</Link>
        <Link href="/#categories">{t.navCategories}</Link>
        <Link href="/#venues">{t.navVenues}</Link>
        <Link href="/guide">{t.navGuide}</Link>
        <Link href="/report">{t.navReport}</Link>
        <LanguageSwitcher />
      </nav>
    </header>
  );
}

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="site-footer">
      <p>{t.footer1}</p>
      <p className="muted">{t.footer2}</p>
    </footer>
  );
}
