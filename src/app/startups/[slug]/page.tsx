import { notFound } from "next/navigation";
import { getStartupBySlug } from "@/lib/data/repository";
import { StartupDetailClient } from "@/components/startups/StartupDetailClient";

export default async function StartupProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const startup = await getStartupBySlug(slug);
  if (!startup) notFound();
  return <StartupDetailClient startup={startup} />;
}
