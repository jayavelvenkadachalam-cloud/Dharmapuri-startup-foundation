import { getResources } from "@/lib/data/repository";
import { ResourcesClient } from "@/components/resources/ResourcesClient";

export default async function ResourcesPage() {
  const { data, isDemoFallback } = await getResources();
  return <ResourcesClient items={data} isDemo={isDemoFallback} />;
}
