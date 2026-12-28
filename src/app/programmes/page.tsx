import { getProgrammes } from "@/lib/data/repository";
import { ProgrammesClient } from "@/components/programmes/ProgrammesClient";

export default async function ProgrammesPage() {
  const { data, isDemoFallback } = await getProgrammes();
  return <ProgrammesClient programmes={data} isDemo={isDemoFallback} />;
}
