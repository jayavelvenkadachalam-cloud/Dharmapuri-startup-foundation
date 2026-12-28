import { notFound } from "next/navigation";
import { getProgrammeBySlug } from "@/lib/data/repository";
import { ProgrammeDetailClient } from "@/components/programmes/ProgrammeDetailClient";

export default async function ProgrammeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const programme = await getProgrammeBySlug(slug);
  if (!programme) notFound();
  return <ProgrammeDetailClient programme={programme} />;
}
