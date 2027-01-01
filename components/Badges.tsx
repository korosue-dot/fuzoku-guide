"use client";

import { useI18n } from "@/lib/i18n";
import type { EnglishSupport, VerificationStatus } from "@/lib/types";

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  const { t } = useI18n();
  const label = {
    verified: t.verified,
    official_site: t.officialSite,
    portal_declared: t.portalDeclared,
    unverified: t.unverified,
  }[status];
  return <span className={`badge badge-${status}`}>{label}</span>;
}

export function EnglishBadge({ level }: { level: EnglishSupport }) {
  const { t } = useI18n();
  const label = {
    full: t.englishFull,
    basic: t.englishBasic,
    none: t.englishNone,
    unknown: t.englishUnknown,
  }[level];
  return <span className="badge badge-neutral">{label}</span>;
}
