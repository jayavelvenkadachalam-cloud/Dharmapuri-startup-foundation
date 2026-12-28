"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertCircle, UserRound } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { applyAsMentor, type ActionResult } from "@/lib/actions/forms";
import type { Mentor } from "@/lib/types";
import { pickLang } from "@/lib/utils";
import { DemoNoticeBanner, PageHero } from "@/components/layout/PageChrome";

export function MentorsClient({ mentors, isDemo }: { mentors: Mentor[]; isDemo: boolean }) {
  const { lang, t } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ActionResult | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const res = await applyAsMentor(new FormData(e.currentTarget));
    setResult(res);
    setSubmitting(false);
    if (res.ok) e.currentTarget.reset();
  }

  return (
    <div>
      <PageHero
        badge={t.nav.mentors}
        title={lang === "ta" ? "வழிகாட்டிகள்" : "Mentors & Domain Advisors"}
        subtitle={
          lang === "ta"
            ? "புதிய தொழில்முனைவோருடன் தங்கள் அனுபவத்தைப் பகிர விரும்பும் வல்லுநர்கள். சரிபார்க்கப்பட்ட சுயவிவரங்கள் மட்டுமே வெளியிடப்படும்."
            : "Experienced practitioners offering guidance to early-stage founders. Verified mentor profiles are published only after review."
        }
      />
      {isDemo && <DemoNoticeBanner />}
      <section className="dsf-container py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mentors.map((m) => (
            <Link key={m.id} href={`/mentors/${m.slug}`} className="dsf-card p-6 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-dsf-navy text-white">
                  <UserRound className="h-6 w-6" />
                </div>
                {m.is_demo && <span className="dsf-badge-demo">{t.brand.demoBadge}</span>}
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-dsf-navy">{pickLang(lang, m.name_en, m.name_ta)}</h2>
              <p className="text-xs font-medium text-dsf-blue">{pickLang(lang, m.title_en, m.title_ta)}</p>
              <p className="mt-3 flex-1 text-sm text-dsf-muted">{pickLang(lang, m.bio_en, m.bio_ta)}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {m.expertise.slice(0, 3).map((tag) => (
                  <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-dsf-blue">
                {t.common.viewDetails} <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>

        <div id="apply" className="mt-16 rounded-3xl border border-dsf-border bg-dsf-surface p-6 sm:p-10">
          <h2 className="font-display text-2xl font-bold text-dsf-navy">
            {lang === "ta" ? "வழிகாட்டியாகப் பதிவு செய்க" : "Register as a Mentor"}
          </h2>
          <p className="mt-1 text-sm text-dsf-muted">
            {lang === "ta"
              ? "நிர்வாகச் சரிபார்ப்புக்குப் பின் உங்கள் சுயவிவரம் வெளியிடப்படும்."
              : "Submit your details below. Profiles are published only after verification and consent."}
          </p>
          {result && (
            <div className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-sm ${result.ok ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-rose-200 bg-rose-50 text-rose-900"}`}>
              {result.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />}
              <span>{lang === "ta" ? result.messageTa : result.messageEn}</span>
            </div>
          )}
          <form onSubmit={onSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
            <div><label className="dsf-label">{lang === "ta" ? "பெயர் (ஆங்கிலம்)" : "Name (English)"} *</label><input name="name_en" required className="dsf-input" /></div>
            <div><label className="dsf-label">{lang === "ta" ? "பெயர் (தமிழ்)" : "Name (Tamil)"} *</label><input name="name_ta" required className="dsf-input" /></div>
            <div><label className="dsf-label">{lang === "ta" ? "பதவி / துறை (ஆங்கிலம்)" : "Title / Role (English)"} *</label><input name="title_en" required className="dsf-input" /></div>
            <div><label className="dsf-label">{lang === "ta" ? "பதவி / துறை (தமிழ்)" : "Title / Role (Tamil)"} *</label><input name="title_ta" required className="dsf-input" /></div>
            <div><label className="dsf-label">{t.forms.organization}</label><input name="organization" className="dsf-input" /></div>
            <div><label className="dsf-label">{t.forms.expertise} *</label><input name="expertise" required placeholder="AgriTech, Marketing, Finance" className="dsf-input" /></div>
            <div className="sm:col-span-2"><label className="dsf-label">{t.forms.bioEn} *</label><textarea name="bio_en" rows={3} minLength={20} required className="dsf-input" /></div>
            <div className="sm:col-span-2"><label className="dsf-label">{t.forms.bioTa} *</label><textarea name="bio_ta" rows={3} minLength={10} required className="dsf-input" /></div>
            <div className="sm:col-span-2"><button type="submit" disabled={submitting} className="dsf-btn-primary">{submitting ? t.common.submitting : t.common.submit}</button></div>
          </form>
        </div>
      </section>
    </div>
  );
}
