"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, CheckCircle2, AlertCircle, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { registerForEvent, type ActionResult } from "@/lib/actions/forms";
import type { EventItem } from "@/lib/types";
import { formatDate, pickLang } from "@/lib/utils";
import { DemoNoticeBanner } from "@/components/layout/PageChrome";

export function EventDetailClient({ event }: { event: EventItem }) {
  const { lang, t } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ActionResult | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const res = await registerForEvent(new FormData(e.currentTarget));
    setResult(res);
    setSubmitting(false);
    if (res.ok) e.currentTarget.reset();
  }

  return (
    <div>
      {event.is_demo && <DemoNoticeBanner />}
      <div className="dsf-container py-10">
        <Link href="/events" className="inline-flex items-center gap-1.5 text-sm font-medium text-dsf-blue hover:underline">
          <ArrowLeft className="h-4 w-4" /> {t.common.back}
        </Link>
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 dsf-card p-6 sm:p-8">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-dsf-blue/10 px-3 py-0.5 text-xs font-semibold text-dsf-blue">{event.event_type}</span>
              {event.is_demo && <span className="dsf-badge-demo">{t.brand.demoBadge}</span>}
            </div>
            <h1 className="mt-4 font-display text-3xl font-extrabold text-dsf-navy">{pickLang(lang, event.title_en, event.title_ta)}</h1>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-dsf-muted">
              <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4 text-dsf-orange-dark" /> {formatDate(event.start_at, lang)}</span>
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-dsf-blue" /> {pickLang(lang, event.venue_en, event.venue_ta)}</span>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-slate-700">{pickLang(lang, event.description_en, event.description_ta)}</p>
          </div>

          <div className="lg:col-span-5 dsf-card p-6">
            <h2 className="font-display text-xl font-bold text-dsf-navy">{t.common.registerNow}</h2>
            {result && (
              <div className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-sm ${result.ok ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-rose-200 bg-rose-50 text-rose-900"}`}>
                {result.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />}
                <span>{lang === "ta" ? result.messageTa : result.messageEn}</span>
              </div>
            )}
            <form onSubmit={onSubmit} className="mt-4 space-y-4">
              <input type="hidden" name="event_id" value={event.id} />
              <div><label className="dsf-label">{t.forms.fullName} *</label><input name="full_name" required className="dsf-input" /></div>
              <div><label className="dsf-label">{t.forms.email} *</label><input name="email" type="email" required className="dsf-input" /></div>
              <div><label className="dsf-label">{t.forms.phone}</label><input name="phone" className="dsf-input" /></div>
              <div><label className="dsf-label">{t.forms.organization}</label><input name="organization" className="dsf-input" /></div>
              <button type="submit" disabled={submitting} className="dsf-btn-primary w-full">{submitting ? t.common.submitting : t.common.registerNow}</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
