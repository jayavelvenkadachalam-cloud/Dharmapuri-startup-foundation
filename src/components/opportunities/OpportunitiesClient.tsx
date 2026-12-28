"use client";

import { Lightbulb, Info } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import type { DistrictOpportunity } from "@/lib/types";
import { pickLang } from "@/lib/utils";
import { DemoNoticeBanner, PageHero } from "@/components/layout/PageChrome";

export function OpportunitiesClient({ items, isDemo }: { items: DistrictOpportunity[]; isDemo: boolean }) {
  const { lang, t } = useLanguage();
  return (
    <div>
      <PageHero
        badge={t.brand.potentialBadge}
        title={lang === "ta" ? "தர்மபுரி மாவட்ட வாய்ப்புகள்" : "Dharmapuri District Opportunities"}
        subtitle={
          lang === "ta"
            ? "வேளாண்மை, உணவுப் பதப்படுத்தல், உற்பத்தி, தொழில்நுட்பம், சுற்றுலா மற்றும் கிராமப்புறச் சேவைகளுக்கான சாத்தியமான யோசனைத் தொகுப்புகள்."
            : "Idea categories across agriculture, food processing, manufacturing, technology, tourism, and local services — clearly labelled as potential opportunities requiring independent research."
        }
      />
      {isDemo && <DemoNoticeBanner />}
      <section className="dsf-container py-12">
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-cyan-200 bg-cyan-50 p-4 text-sm text-cyan-950">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-dsf-cyan-dark" />
          <p>
            {lang === "ta"
              ? "இந்தத் துறைகள் அனைத்தும் 'சாத்தியமான வாய்ப்புகள்' என மட்டுமே பட்டியலிடப்பட்டுள்ளன. முதலீடு செய்வதற்கு முன் சுயாதீன சந்தை ஆய்வு மற்றும் களச் சரிபார்ப்பு அவசியம்."
              : "All categories below are labelled as Potential Opportunities unless backed by verified market research. Founders should conduct independent validation before investing time or capital."}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {items.map((item) => {
            const ideas = lang === "ta" && item.potential_ideas_ta.length ? item.potential_ideas_ta : item.potential_ideas_en;
            return (
              <div key={item.id} className="dsf-card p-6 flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="dsf-badge-potential">{t.brand.potentialBadge}</span>
                  <span className="text-xs font-semibold text-dsf-muted">{item.category}</span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-dsf-navy">{pickLang(lang, item.title_en, item.title_ta)}</h2>
                <p className="mt-2 text-sm text-dsf-muted">{pickLang(lang, item.summary_en, item.summary_ta)}</p>
                <div className="mt-5">
                  <h3 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-dsf-blue">
                    <Lightbulb className="h-3.5 w-3.5" /> {lang === "ta" ? "சாத்தியமான யோசனைகள்" : "Potential Idea Directions"}
                  </h3>
                  <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {ideas.map((idea) => (
                      <li key={idea} className="rounded-xl bg-dsf-surface px-3 py-2 text-xs font-medium text-dsf-navy border border-dsf-border/70">
                        {idea}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-5 border-t border-dsf-border pt-4 text-xs leading-relaxed text-slate-600">
                  {pickLang(lang, item.local_context_en, item.local_context_ta)}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
