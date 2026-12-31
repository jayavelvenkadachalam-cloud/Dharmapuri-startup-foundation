"use client";

import { useLanguage } from "@/lib/i18n/context";
import { CLUB_DEMO_NEWS } from "@/lib/data/club-demo";
import { DemoNoticeBanner, PageHero } from "@/components/layout/PageChrome";
import { Badge, Card } from "@/components/ui/primitives";

export default function NewsPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";

  return (
    <div className="bg-dsc-cream">
      <PageHero
        badge={isTa ? "செய்திகள் / வலைப்பதிவு" : "News & Blog"}
        title={isTa ? "சமூகச் செய்திகள் & வழிகாட்டிகள்" : "News, Updates & Insights"}
        subtitle={
          isTa
            ? "அறிவிப்புகள், பட்டறைச் சுருக்கங்கள் மற்றும் தொழில்முனைவோர் வழிகாட்டிகள். மாதிரிப் பதிவுகள் கீழே கொடுக்கப்பட்டுள்ளன."
            : "Announcements, event recaps, and practical founder articles. Sample entries shown until live updates are published."
        }
      />
      <DemoNoticeBanner />
      <section className="dsc-container py-12">
        <div className="grid gap-6 md:grid-cols-3">
          {CLUB_DEMO_NEWS.map((post) => (
            <Card key={post.id} className="flex flex-col p-6">
              <div className="flex items-center justify-between gap-2">
                <Badge tone="sage">{post.category}</Badge>
                <Badge tone="orange">{post.date}</Badge>
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-dsc-forest">
                {isTa ? post.titleTa : post.titleEn}
              </h2>
              <p className="mt-2 flex-1 text-sm text-dsc-muted">
                {isTa ? post.summaryTa : post.summaryEn}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
