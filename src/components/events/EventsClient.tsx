"use client";

import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import type { EventItem } from "@/lib/types";
import { formatDate, pickLang } from "@/lib/utils";
import { DemoNoticeBanner, PageHero } from "@/components/layout/PageChrome";

export function EventsClient({ events, isDemo }: { events: EventItem[]; isDemo: boolean }) {
  const { lang, t } = useLanguage();
  return (
    <div>
      <PageHero
        badge={t.nav.events}
        title={lang === "ta" ? "நிகழ்வுகள் மற்றும் பட்டறைகள்" : "Events & Workshops"}
        subtitle={
          lang === "ta"
            ? "சமூகச் சந்திப்புகள், பயிற்சிப் பட்டறைகள் மற்றும் நிறுவனர்கள் கலந்துரையாடல்கள்."
            : "Community meetups, founder clinics, and learning sessions. Sample events are clearly marked DEMO DATA."
        }
      />
      {isDemo && <DemoNoticeBanner />}
      <section className="dsf-container py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {events.map((ev) => (
            <Link key={ev.id} href={`/events/${ev.slug}`} className="dsf-card p-6 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-dsf-orange/15 px-3 py-0.5 text-xs font-semibold text-dsf-orange-dark">
                  <Calendar className="h-3.5 w-3.5" /> {formatDate(ev.start_at, lang)}
                </span>
                {ev.is_demo && <span className="dsf-badge-demo">{t.brand.demoBadge}</span>}
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-dsf-navy">{pickLang(lang, ev.title_en, ev.title_ta)}</h2>
              <p className="mt-2 flex-1 text-sm text-dsf-muted">{pickLang(lang, ev.summary_en, ev.summary_ta)}</p>
              <div className="mt-4 flex items-center justify-between border-t border-dsf-border pt-4 text-xs text-dsf-muted">
                <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {pickLang(lang, ev.venue_en, ev.venue_ta)}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-dsf-blue">{t.common.registerNow} <ArrowRight className="h-3.5 w-3.5" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
