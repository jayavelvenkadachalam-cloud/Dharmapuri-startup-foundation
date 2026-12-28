import { notFound } from "next/navigation";
import { getMentorBySlug } from "@/lib/data/repository";
import { MentorDetailClient } from "@/components/mentors/MentorDetailClient";

export default async function MentorProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const mentor = await getMentorBySlug(slug);
  if (!mentor) notFound();
  return <MentorDetailClient mentor={mentor} />;
}
