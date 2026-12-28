import { getFundingOpportunities } from "@/lib/data/repository";
import { FundingClient } from "@/components/funding/FundingClient";

export default async function FundingPage() {
  const { data, isDemoFallback } = await getFundingOpportunities();
  return <FundingClient items={data} isDemo={isDemoFallback} />;
}
