"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen, Clock } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import type { ResourceItem } from "@/lib/types";
import { pickLang } from "@/lib/utils";
import { DemoNoticeBanner } from "@/components/layout/PageChrome";

export function ResourceDetailClient({ resource }: { resource: ResourceItem }) {
  const { lang, t } = useLanguage();
  return (
    <div>
      {resource.is_demo && <DemoNoticeBanner />}
      <article className="dsf-container max-w-3xl py-12">
        <Link href="/resources" className="inline-flex items-center gap-1.5 text-sm font-medium text-dsf-blue hover:underline">
          <ArrowLeft className="h-4 w-4" /> {t.common.back}
        </Link>
        <div className="mt-6 dsf-card p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 rounded-full bg-dsf-blue/10 px-3 py-0.5 font-semibold text-dsf-blue">
              <BookOpen className="h-3.5 w-3.5" /> {resource.category} • {resource.format}
            </span>
            <span className="inline-flex items-center gap-1 text-dsf-muted">
              <Clock className="h-3.5 w-3.5" /> {resource.reading_time_minutes || 5} min
            </span>
            {resource.is_demo && <span className="dsf-badge-demo">{t.brand.demoBadge}</span>}
          </div>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-dsf-navy">{pickLang(lang, resource.title_en, resource.title_ta)}</h1>
          <p className="mt-3 text-base text-dsf-muted">{pickLang(lang, resource.summary_en, resource.summary_ta)}</p>
          <div className="mt-8 border-t border-dsf-border pt-6 text-sm leading-7 text-slate-700 whitespace-pre-line">
            {pickLang(lang, resource.content_en, resource.content_ta)}
          </div>
        </div>
      </article>
    </div>
  );
}
