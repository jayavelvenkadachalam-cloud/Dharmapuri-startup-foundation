import { getMentors } from "@/lib/data/repository";
import { MentorsClient } from "@/components/mentors/MentorsClient";

export default async function MentorsPage() {
  const { data, isDemoFallback } = await getMentors();
  return <MentorsClient mentors={data} isDemo={isDemoFallback} />;
}
