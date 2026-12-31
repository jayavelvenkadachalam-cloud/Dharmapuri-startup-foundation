"use client";

import { useLanguage } from "@/lib/i18n/context";
import { CLUB_PROGRAMS } from "@/lib/data/club-demo";
import { DemoNoticeBanner, PageHero } from "@/components/layout/PageChrome";
import { ProgramCard } from "@/components/ui/cards";

export default function ProgramsPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";

  return (
    <div className="bg-dsc-cream">
      <PageHero
        badge={isTa ? "திட்டங்கள்" : "Programs"}
        title={isTa ? "ஸ்டார்ட்அப் திட்டங்கள் & ஆதரவு" : "Startup Programs"}
        subtitle={
          isTa
            ? "யோசனை நிலையிலிருந்து வளர்ச்சி வரை தொழில்முனைவோரை இணைக்கும் ஆறு முக்கிய சமூகத் திட்டங்கள்."
            : "Six community-focused tracks spanning incubation, mentorship, women founders, inclusive innovation, workshops, and networking."
        }
      />
      <DemoNoticeBanner />
      <section className="dsc-container py-14">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CLUB_PROGRAMS.map((p) => (
            <ProgramCard key={p.id} program={p} lang={lang} />
          ))}
        </div>
      </section>
    </div>
  );
}
