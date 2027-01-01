"use client";

import Link from "next/link";
import { EnglishBadge, VerificationBadge } from "@/components/Badges";
import {
  localizeSampleValue,
  localizedArea,
  localizedCategoryName,
  localizedCityName,
  localizedVenueName,
  useI18n,
} from "@/lib/i18n";
import type { Venue } from "@/lib/types";

export default function VenueDetail({ venue }: { venue: Venue }) {
  const { lang, t } = useI18n();

  const acceptance = {
    accepted: t.acceptanceAccepted,
    not_accepted: t.acceptanceNotAccepted,
    unknown: t.acceptanceUnknown,
  }[venue.foreignerAcceptance];

  const rows: Array<[string, string]> = [
    [
      t.detailCityArea,
      `${localizedCityName(venue.citySlug, lang)} · ${localizedArea(venue, lang, t)}`,
    ],
    [t.detailCategory, localizedCategoryName(venue.categorySlug, lang)],
    [t.detailAcceptance, acceptance],
    [t.detailId, localizeSampleValue(venue.idRequirements, t)],
    [t.detailPrice, localizeSampleValue(venue.priceRange, t)],
    [t.detailReservation, localizeSampleValue(venue.reservationMethod, t)],
    [
      t.detailPayment,
      venue.paymentMethods.map((m) => localizeSampleValue(m, t)).join(", ") ||
        t.toBeConfirmed,
    ],
    [t.detailStation, localizeSampleValue(venue.nearestStation, t)],
    [t.detailHours, localizeSampleValue(venue.hours, t)],
    [t.detailLastVerified, venue.lastVerifiedAt ?? t.notYetChecked],
    [t.detailSource, venue.verificationSource ?? "—"],
  ];

  return (
    <section className="section narrow">
      <Link className="text-link" href="/#venues">
        {t.backToVenues}
      </Link>
      <div className="badge-row">
        {venue.isSample && <span className="badge badge-sample">{t.sampleListing}</span>}
        <VerificationBadge status={venue.verificationStatus} />
        <EnglishBadge level={venue.englishSupport} />
      </div>
      <h1>{localizedVenueName(venue, lang, t)}</h1>
      {venue.isSample && <p className="notice">{t.sampleNotice}</p>}
      <dl className="detail-table">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p>{localizeSampleValue(venue.notes, t)}</p>
      {venue.officialUrl ? (
        <p>
          <a
            className="button primary"
            href={venue.officialUrl}
            target="_blank"
            rel="noreferrer"
          >
            {t.officialWebsite}
          </a>
        </p>
      ) : (
        <p className="muted">{t.officialWebsitePending}</p>
      )}
      <p className="muted">{t.correctionNote}</p>
    </section>
  );
}
