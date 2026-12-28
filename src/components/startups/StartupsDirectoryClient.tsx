"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Search, Users } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { STARTUP_INDUSTRIES, STARTUP_STAGES, type Startup } from "@/lib/types";
import { pickLang } from "@/lib/utils";
import { DemoNoticeBanner, PageHero } from "@/components/layout/PageChrome";

export function StartupsDirectoryClient({
  startups,
  isDemo,
  initialIndustry = "all",
}: {
  startups: Startup[];
  isDemo: boolean;
  initialIndustry?: string;
}) {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState("");
  const [industry, setIndustry] = useState(initialIndustry);
  const [stage, setStage] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return startups.filter((s) => {
      if (industry !== "all" && s.industry !== industry) return false;
      if (stage !== "all" && s.stage !== stage) return false;
      if (!q) return true;
      return (
        s.name_en.toLowerCase().includes(q) ||
        s.name_ta.toLowerCase().includes(q) ||
        s.tagline_en.toLowerCase().includes(q) ||
        s.tagline_ta.toLowerCase().includes(q) ||
        s.location.toLowerCase().includes(q)
      );
    });
  }, [startups, query, industry, stage]);

  return (
    <div>
      <PageHero
        badge={t.nav.startups}
        title={lang === "ta" ? "ஸ்டார்ட்அப் பட்டியல்" : "Startups Directory"}
        subtitle={
          lang === "ta"
            ? "தர்மபுரி மாவட்டத்தைச் சேர்ந்த ஸ்டார்ட்அப் முயற்சிகளைத் துறை மற்றும் கட்டம் வாரியாகத் தேடுங்கள்."
            : "Search and filter ventures submitted from Dharmapuri district by industry and stage."
        }
      >
        <Link href="/submit-startup" className="dsf-btn-accent">
          {t.nav.submitStartup}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      {isDemo && <DemoNoticeBanner />}

      <section className="dsf-container py-12">
        <div className="grid gap-4 rounded-2xl border border-dsf-border bg-dsf-surface p-4 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === "ta" ? "பெயர், இடம் அல்லது யோசனையால் தேடுங்கள்..." : "Search by name, tagline, or location..."}
              className="dsf-input pl-10"
            />
          </div>
          <div className="md:col-span-3">
            <select value={industry} onChange={(e) => setIndustry(e.target.value)} className="dsf-input">
              <option value="all">{t.common.industry}: {t.common.filterAll}</option>
              {STARTUP_INDUSTRIES.map((ind) => (
                <option key={ind.id} value={ind.id}>{pickLang(lang, ind.en, ind.ta)}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <select value={stage} onChange={(e) => setStage(e.target.value)} className="dsf-input">
              <option value="all">{t.common.stage}: {t.common.filterAll}</option>
              {STARTUP_STAGES.map((st) => (
                <option key={st.id} value={st.id}>{pickLang(lang, st.en, st.ta)}</option>
              ))}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-dsf-border p-12 text-center text-sm text-dsf-muted">
            {t.common.noResults}
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((startup) => {
              const indObj = STARTUP_INDUSTRIES.find((i) => i.id === startup.industry);
              const stageObj = STARTUP_STAGES.find((st) => st.id === startup.stage);
              return (
                <Link key={startup.id} href={`/startups/${startup.slug}`} className="dsf-card overflow-hidden flex flex-col">
                  <div className="relative h-44 bg-dsf-navy/5">
                    {startup.cover_image_url && (
                      <img
                        src={startup.cover_image_url}
                        alt={pickLang(lang, startup.name_en, startup.name_ta)}
                        className="h-full w-full object-cover"
                      />
                    )}
                    {startup.is_demo && (
                      <span className="dsf-badge-demo absolute left-3 top-3">{t.brand.demoBadge}</span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-dsf-blue/10 px-2.5 py-0.5 font-semibold text-dsf-blue">
                        {indObj ? pickLang(lang, indObj.en, indObj.ta) : startup.industry}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700">
                        {stageObj ? pickLang(lang, stageObj.en, stageObj.ta) : startup.stage}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-lg font-bold text-dsf-navy">
                      {pickLang(lang, startup.name_en, startup.name_ta)}
                    </h2>
                    <p className="mt-2 flex-1 text-sm text-dsf-muted">
                      {pickLang(lang, startup.tagline_en, startup.tagline_ta)}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-dsf-border pt-3 text-xs text-dsf-muted">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" /> {startup.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" /> {startup.team_size || 1}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
