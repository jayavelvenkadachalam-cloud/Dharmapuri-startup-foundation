import { getStartups } from "@/lib/data/repository";
import { StartupsDirectoryClient } from "@/components/startups/StartupsDirectoryClient";

export default async function StartupsPage({
  searchParams,
}: {
  searchParams: Promise<{ industry?: string }>;
}) {
  const sp = await searchParams;
  const { data, isDemoFallback } = await getStartups();
  return (
    <StartupsDirectoryClient
      startups={data}
      isDemo={isDemoFallback}
      initialIndustry={sp.industry || "all"}
    />
  );
}
