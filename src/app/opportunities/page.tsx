import { getDistrictOpportunities } from "@/lib/data/repository";
import { OpportunitiesClient } from "@/components/opportunities/OpportunitiesClient";

export default async function OpportunitiesPage() {
  const { data, isDemoFallback } = await getDistrictOpportunities();
  return <OpportunitiesClient items={data} isDemo={isDemoFallback} />;
}
