"use client";

import Link from "next/link";
import { ArrowRight, Clock, Layers } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import type { Programme } from "@/lib/types";
import { pickLang } from "@/lib/utils";
import { DemoNoticeBanner, PageHero } from "@/components/layout/PageChrome";

export function ProgrammesClient({ programmes, isDemo }: { programmes: Programme[]; isDemo: boolean }) {
  const { lang, t } = useLanguage();
  return (
    <div>
      <PageHero
        badge={t.nav.programmes}
        title={lang === "ta" ? "திட்டங்கள் மற்றும் பயிற்சிகள்" : "Programmes & Learning Cohorts"}
        subtitle={
          lang === "ta"
            ? "புதிய நிறுவனர்கள் மற்றும் மாணவர்களுக்கான முன்மொழியப்பட்ட பயிற்சித் திட்டங்கள்."
            : "Proposed startup sprints and sector labs designed for first-time builders in Dharmapuri."
        }
      />
      {isDemo && <DemoNoticeBanner />}
      <section className="dsf-container py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {programmes.map((p) => (
            <Link key={p.id} href={`/programmes/${p.slug}`} className="dsf-card flex flex-col p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-dsf-blue/10 px-3 py-0.5 text-xs font-semibold text-dsf-blue">{p.category}</span>
                {p.is_demo && <span className="dsf-badge-demo">{t.brand.demoBadge}</span>}
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-dsf-navy">{pickLang(lang, p.title_en, p.title_ta)}</h2>
              <p className="mt-2 flex-1 text-sm text-dsf-muted">{pickLang(lang, p.summary_en, p.summary_ta)}</p>
              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-dsf-border pt-4 text-xs text-dsf-muted">
                <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {pickLang(lang, p.duration_en, p.duration_ta)}</span>
                <span className="inline-flex items-center gap-1"><Layers className="h-3.5 w-3.5" /> {p.format || "Hybrid"}</span>
                <span className="ml-auto inline-flex items-center gap-1 font-semibold text-dsf-blue">
                  {t.common.viewDetails} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
