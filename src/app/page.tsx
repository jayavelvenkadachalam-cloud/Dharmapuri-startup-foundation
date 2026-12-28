import { getDistrictOpportunities, getEvents, getStartups } from "@/lib/data/repository";
import { HomeView } from "@/components/home/HomeView";

export default async function HomePage() {
  const [startupsRes, oppsRes, eventsRes] = await Promise.all([
    getStartups(),
    getDistrictOpportunities(),
    getEvents(),
  ]);

  return (
    <HomeView
      startups={startupsRes.data}
      opportunities={oppsRes.data}
      events={eventsRes.data}
      isDemo={startupsRes.isDemoFallback || oppsRes.isDemoFallback || eventsRes.isDemoFallback}
    />
  );
}
