import { notFound } from "next/navigation";
import { getEventBySlug } from "@/lib/data/repository";
import { EventDetailClient } from "@/components/events/EventDetailClient";

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();
  return <EventDetailClient event={event} />;
}
