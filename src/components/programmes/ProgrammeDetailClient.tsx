"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, AlertCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { applyToProgramme, type ActionResult } from "@/lib/actions/forms";
import { STARTUP_STAGES, type Programme } from "@/lib/types";
import { pickLang } from "@/lib/utils";
import { DemoNoticeBanner } from "@/components/layout/PageChrome";

export function ProgrammeDetailClient({ programme }: { programme: Programme }) {
  const { lang, t } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ActionResult | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const res = await applyToProgramme(new FormData(e.currentTarget));
    setResult(res);
    setSubmitting(false);
    if (res.ok) e.currentTarget.reset();
  }

  return (
    <div>
      {programme.is_demo && <DemoNoticeBanner />}
      <div className="dsf-container py-10">
        <Link href="/programmes" className="inline-flex items-center gap-1.5 text-sm font-medium text-dsf-blue hover:underline">
          <ArrowLeft className="h-4 w-4" /> {t.common.back}
        </Link>
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="dsf-card p-6 sm:p-8">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-dsf-blue/10 px-3 py-0.5 text-xs font-semibold text-dsf-blue">{programme.category}</span>
                {programme.is_demo && <span className="dsf-badge-demo">{t.brand.demoBadge}</span>}
              </div>
              <h1 className="mt-4 font-display text-3xl font-extrabold text-dsf-navy">{pickLang(lang, programme.title_en, programme.title_ta)}</h1>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">{pickLang(lang, programme.description_en, programme.description_ta)}</p>
              <div className="mt-6 space-y-4 border-t border-dsf-border pt-6">
                <div>
                  <h2 className="font-display text-base font-bold text-dsf-navy">{lang === "ta" ? "தகுதி" : "Eligibility"}</h2>
                  <p className="mt-1 text-sm text-dsf-muted">{pickLang(lang, programme.eligibility_en, programme.eligibility_ta)}</p>
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-dsf-navy">{lang === "ta" ? "நன்மைகள்" : "What Participants Explore"}</h2>
                  <p className="mt-1 text-sm text-dsf-muted">{pickLang(lang, programme.benefits_en, programme.benefits_ta)}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="dsf-card p-6">
              <h2 className="font-display text-xl font-bold text-dsf-navy">{t.common.applyNow}</h2>
              {result && (
                <div className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-sm ${result.ok ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-rose-200 bg-rose-50 text-rose-900"}`}>
                  {result.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />}
                  <span>{lang === "ta" ? result.messageTa : result.messageEn}</span>
                </div>
              )}
              <form onSubmit={onSubmit} className="mt-4 space-y-4">
                <input type="hidden" name="programme_id" value={programme.id} />
                <div>
                  <label className="dsf-label">{t.forms.fullName} *</label>
                  <input name="applicant_name" required className="dsf-input" />
                </div>
                <div>
                  <label className="dsf-label">{t.forms.email} *</label>
                  <input name="applicant_email" type="email" required className="dsf-input" />
                </div>
                <div>
                  <label className="dsf-label">{t.forms.phone}</label>
                  <input name="applicant_phone" className="dsf-input" />
                </div>
                <div>
                  <label className="dsf-label">{t.common.stage}</label>
                  <select name="stage" className="dsf-input">
                    {STARTUP_STAGES.map((s) => (
                      <option key={s.id} value={s.id}>{pickLang(lang, s.en, s.ta)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="dsf-label">{t.forms.ideaSummary} *</label>
                  <textarea name="idea_summary" rows={4} minLength={20} required className="dsf-input" />
                </div>
                <button type="submit" disabled={submitting} className="dsf-btn-primary w-full">
                  {submitting ? t.common.submitting : t.common.applyNow}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
