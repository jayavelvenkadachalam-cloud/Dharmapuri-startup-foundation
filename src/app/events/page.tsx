import { getEvents } from "@/lib/data/repository";
import { EventsClient } from "@/components/events/EventsClient";

export default async function EventsPage() {
  const { data, isDemoFallback } = await getEvents();
  return <EventsClient events={data} isDemo={isDemoFallback} />;
}
