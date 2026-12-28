"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import type { ResourceItem } from "@/lib/types";
import { pickLang } from "@/lib/utils";
import { DemoNoticeBanner, PageHero } from "@/components/layout/PageChrome";

export function ResourcesClient({ items, isDemo }: { items: ResourceItem[]; isDemo: boolean }) {
  const { lang, t } = useLanguage();
  return (
    <div>
      <PageHero
        badge={t.nav.resources}
        title={lang === "ta" ? "கற்றல் வளங்கள்" : "Startup Learning Resources"}
        subtitle={
          lang === "ta"
            ? "புதிய நிறுவனர்களுக்கான நடைமுறை வழிகாட்டிகள், சரிபார்ப்புப் பட்டியல்கள் மற்றும் வார்ப்புருக்கள்."
            : "Practical guides, validation checklists, and bilingual templates for aspiring entrepreneurs."
        }
      />
      {isDemo && <DemoNoticeBanner />}
      <section className="dsf-container py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Link key={item.id} href={`/resources/${item.slug}`} className="dsf-card p-6 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-dsf-blue/10 px-2.5 py-0.5 text-xs font-semibold text-dsf-blue">
                  <BookOpen className="h-3.5 w-3.5" /> {item.format}
                </span>
                {item.is_demo && <span className="dsf-badge-demo">{t.brand.demoBadge}</span>}
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-dsf-navy">{pickLang(lang, item.title_en, item.title_ta)}</h2>
              <p className="mt-2 flex-1 text-sm text-dsf-muted">{pickLang(lang, item.summary_en, item.summary_ta)}</p>
              <div className="mt-4 flex items-center justify-between border-t border-dsf-border pt-3 text-xs text-dsf-muted">
                <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {item.reading_time_minutes || 5} min</span>
                <span className="inline-flex items-center gap-1 font-semibold text-dsf-blue">{t.common.viewDetails} <ArrowRight className="h-3.5 w-3.5" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
