import Link from "next/link";
import { notFound } from "next/navigation";
import { EnglishBadge, VerificationBadge } from "@/components/Badges";
import { categoryName, cityName, sampleVenues } from "@/lib/data";
import { getVenue } from "@/lib/venues";

export function generateStaticParams() {
  return sampleVenues.map((v) => ({ id: v.id }));
}

export default async function VenuePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const venue = await getVenue(id);
  if (!venue) notFound();

  const rows: Array<[string, string]> = [
    ["City / area", `${cityName(venue.citySlug)} · ${venue.area}`],
    ["Category", categoryName(venue.categorySlug)],
    ["Foreigner acceptance", venue.foreignerAcceptance.replace("_", " ")],
    ["ID requirements", venue.idRequirements],
    ["Price range", venue.priceRange],
    ["Reservation", venue.reservationMethod],
    ["Payment", venue.paymentMethods.join(", ") || "To be confirmed"],
    ["Nearest station", venue.nearestStation],
    ["Hours", venue.hours],
    ["Last verified", venue.lastVerifiedAt ?? "Not yet checked"],
    ["Verification source", venue.verificationSource ?? "—"],
  ];

  return (
    <section className="section narrow">
      <Link className="text-link" href="/#venues">← Back to venues</Link>
      <div className="badge-row">
        {venue.isSample && <span className="badge badge-sample">Sample listing</span>}
        <VerificationBadge status={venue.verificationStatus} />
        <EnglishBadge level={venue.englishSupport} />
      </div>
      <h1>{venue.name}</h1>
      {venue.isSample && (
        <p className="notice">This is a sample listing for design review. It is not a real venue and does not claim that any real shop accepts foreign customers.</p>
      )}
      <dl className="detail-table">
        {rows.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <p>{venue.notes}</p>
      {venue.officialUrl ? (
        <p><a className="button primary" href={venue.officialUrl} target="_blank" rel="noreferrer">Official website</a></p>
      ) : (
        <p className="muted">Official website: to be added after verification.</p>
      )}
      <p className="muted">Found outdated information? A correction-report form is planned for the public launch.</p>
    </section>
  );
}
