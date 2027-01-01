import { notFound } from "next/navigation";
import VenueDetail from "@/components/VenueDetail";
import { sampleVenues } from "@/lib/data";
import { getVenue } from "@/lib/venues";

export function generateStaticParams() {
  return sampleVenues.map((v) => ({ id: v.id }));
}

export default async function VenuePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const venue = await getVenue(id);
  if (!venue) notFound();
  return <VenueDetail venue={venue} />;
}
