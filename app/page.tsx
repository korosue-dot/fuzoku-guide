import HomeContent from "@/components/HomeContent";
import { getVenues } from "@/lib/venues";

export const revalidate = 3600;

export default async function HomePage() {
  const { venues, source } = await getVenues();
  return <HomeContent venues={venues} source={source} />;
}
