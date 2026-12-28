"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, AlertCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { submitMentorshipRequest, type ActionResult } from "@/lib/actions/forms";
import type { Mentor } from "@/lib/types";
import { pickLang } from "@/lib/utils";
import { DemoNoticeBanner } from "@/components/layout/PageChrome";

export function MentorDetailClient({ mentor }: { mentor: Mentor }) {
  const { lang, t } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ActionResult | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const res = await submitMentorshipRequest(new FormData(e.currentTarget));
    setResult(res);
    setSubmitting(false);
    if (res.ok) e.currentTarget.reset();
  }

  return (
    <div>
      {mentor.is_demo && <DemoNoticeBanner />}
      <div className="dsf-container py-10">
        <Link href="/mentors" className="inline-flex items-center gap-1.5 text-sm font-medium text-dsf-blue hover:underline">
          <ArrowLeft className="h-4 w-4" /> {t.common.back}
        </Link>
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 dsf-card p-6 sm:p-8">
            {mentor.is_demo && <span className="dsf-badge-demo">{t.brand.demoBadge}</span>}
            <h1 className="mt-3 font-display text-3xl font-extrabold text-dsf-navy">{pickLang(lang, mentor.name_en, mentor.name_ta)}</h1>
            <p className="mt-1 text-sm font-semibold text-dsf-blue">{pickLang(lang, mentor.title_en, mentor.title_ta)}</p>
            {mentor.organization && <p className="mt-1 text-xs text-dsf-muted">{mentor.organization}</p>}
            <p className="mt-6 text-sm leading-relaxed text-slate-700">{pickLang(lang, mentor.bio_en, mentor.bio_ta)}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {mentor.expertise.map((ex) => (
                <span key={ex} className="rounded-full bg-dsf-surface border border-dsf-border px-3 py-1 text-xs font-medium text-dsf-navy">{ex}</span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 dsf-card p-6">
            <h2 className="font-display text-xl font-bold text-dsf-navy">{lang === "ta" ? "வழிகாட்டல் கோருக" : "Request Mentorship"}</h2>
            {result && (
              <div className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-sm ${result.ok ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-rose-200 bg-rose-50 text-rose-900"}`}>
                {result.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />}
                <span>{lang === "ta" ? result.messageTa : result.messageEn}</span>
              </div>
            )}
            <form onSubmit={onSubmit} className="mt-4 space-y-4">
              <input type="hidden" name="mentor_id" value={mentor.id} />
              <div><label className="dsf-label">{t.forms.topic} *</label><input name="topic" required className="dsf-input" /></div>
              <div>
                <label className="dsf-label">{t.forms.preferredMode}</label>
                <select name="preferred_mode" className="dsf-input">
                  <option value="online">Online</option>
                  <option value="in_person">In Person</option>
                  <option value="email">Email</option>
                </select>
              </div>
              <div><label className="dsf-label">{t.forms.message} *</label><textarea name="message" rows={4} minLength={15} required className="dsf-input" /></div>
              <button type="submit" disabled={submitting} className="dsf-btn-primary w-full">{submitting ? t.common.submitting : t.common.submit}</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
