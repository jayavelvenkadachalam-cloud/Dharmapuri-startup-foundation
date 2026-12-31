"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MessageSquare, Search, UserRound } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { CLUB_DEMO_DISCUSSIONS, CLUB_DEMO_MEMBERS } from "@/lib/data/club-demo";
import { DemoNoticeBanner, PageHero } from "@/components/layout/PageChrome";
import { Badge, Card } from "@/components/ui/primitives";

export default function CommunityPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  const [q, setQ] = useState("");
  const [expertise, setExpertise] = useState("all");

  const skills = Array.from(new Set(CLUB_DEMO_MEMBERS.map((m) => m.expertise)));
  const members = useMemo(
    () =>
      CLUB_DEMO_MEMBERS.filter((m) => {
        if (expertise !== "all" && m.expertise !== expertise) return false;
        if (!q.trim()) return true;
        return (
          m.name.toLowerCase().includes(q.toLowerCase()) ||
          m.expertise.toLowerCase().includes(q.toLowerCase()) ||
          m.role.toLowerCase().includes(q.toLowerCase())
        );
      }),
    [q, expertise]
  );

  return (
    <div className="bg-dsc-cream">
      <PageHero
        badge={isTa ? "சமூகம்" : "Community"}
        title={isTa ? "உறுப்பினர் சமூகம் & விவாதங்கள்" : "Community Hub & Discussions"}
        subtitle={
          isTa
            ? "இணை-நிறுவனர்களைக் கண்டறிந்து கருத்துப் பரிமாற்றம் செய்யும் உறுப்பினர்களுக்கான பகுதி. உண்மையான பயனர் தரவு எதுவும் வெளியிடப்படவில்லை."
            : "A members-only concept for founder connections, co-founder requests, and discussions. No real user data is exposed."
        }
      >
        <Link href="/join" className="dsc-btn-accent">
          {isTa ? "சமூகத்தில் இணையுங்கள்" : "Join to Unlock Community"}
        </Link>
      </PageHero>
      <DemoNoticeBanner />

      <section className="dsc-container py-12 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-dsc-forest">
              {isTa ? "மாதிரி விவாதங்கள்" : "Sample Discussion Topics"}
            </h2>
            <Badge tone="orange">SAMPLE</Badge>
          </div>
          <div className="space-y-4">
            {CLUB_DEMO_DISCUSSIONS.map((d) => (
              <Card key={d.id} className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge tone="sage">{d.category}</Badge>
                  <span className="text-[11px] font-semibold text-dsc-muted">{d.tag}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-dsc-forest">
                  {isTa ? d.topicTa : d.topic}
                </h3>
                <div className="mt-3 flex items-center gap-4 text-xs text-dsc-muted">
                  <span>{d.author}</span>
                  <span className="inline-flex items-center gap-1">
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" /> {d.replies} replies
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <h2 className="font-display text-2xl font-bold text-dsc-forest">
            {isTa ? "மாதிரி உறுப்பினர் பட்டியல்" : "Sample Member Directory"}
          </h2>
          <div className="space-y-3 rounded-2xl border border-dsc-border bg-white p-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" aria-hidden="true" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                aria-label="Search sample members"
                placeholder={isTa ? "பெயர் அல்லது திறமை தேடுக..." : "Search members or skills..."}
                className="dsc-input pl-10"
              />
            </div>
            <select aria-label="Filter by expertise" value={expertise} onChange={(e) => setExpertise(e.target.value)} className="dsc-input">
              <option value="all">{isTa ? "அனைத்துத் திறன்கள்" : "All Expertise"}</option>
              {skills.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="space-y-3">
            {members.map((m) => (
              <Card key={m.id} className="flex items-center gap-3.5 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-dsc-sage text-dsc-forest">
                  <UserRound className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-sm text-dsc-forest">{m.name}</div>
                  <div className="text-xs text-dsc-muted">{m.role} • {m.expertise} • {m.location}</div>
                </div>
                <Badge tone="orange">DEMO</Badge>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
