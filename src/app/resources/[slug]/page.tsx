import { notFound } from "next/navigation";
import { getResourceBySlug } from "@/lib/data/repository";
import { ResourceDetailClient } from "@/components/resources/ResourceDetailClient";

export default async function ResourceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = await getResourceBySlug(slug);
  if (!resource) notFound();
  return <ResourceDetailClient resource={resource} />;
}
