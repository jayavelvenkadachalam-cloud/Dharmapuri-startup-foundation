"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { submitStartupProfile, type ActionResult } from "@/lib/actions/forms";
import { STARTUP_INDUSTRIES, STARTUP_STAGES } from "@/lib/types";
import { pickLang } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageChrome";

export default function SubmitStartupPage() {
  const { lang, t } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ActionResult | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    const fd = new FormData(e.currentTarget);
    const res = await submitStartupProfile(fd);
    setResult(res);
    setSubmitting(false);
    if (res.ok) e.currentTarget.reset();
  }

  return (
    <div>
      <PageHero
        badge={t.nav.submitStartup}
        title={lang === "ta" ? "உங்கள் ஸ்டார்ட்அப்பைச் சமர்ப்பிக்கவும்" : "Submit Your Startup"}
        subtitle={
          lang === "ta"
            ? "ஆங்கிலம் மற்றும் தமிழில் உங்கள் ஸ்டார்ட்அப் விவரங்களைப் பகிருங்கள். நிர்வாகச் சரிபார்ப்புக்குப் பின் பட்டியலில் சேர்க்கப்படும்."
            : "Share your venture in English and Tamil. Submissions are reviewed by an administrator before appearing in the public directory."
        }
      />

      <section className="dsf-container py-12">
        <div className="mx-auto max-w-3xl rounded-3xl border border-dsf-border bg-white p-6 shadow-card sm:p-10">
          {result && (
            <div
              className={`mb-6 flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                result.ok
                  ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                  : "border-rose-200 bg-rose-50 text-rose-900"
              }`}
            >
              {result.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />}
              <span>{lang === "ta" ? result.messageTa : result.messageEn}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="dsf-label">{t.forms.startupNameEn} *</label>
                <input name="name_en" required className="dsf-input" />
              </div>
              <div>
                <label className="dsf-label">{t.forms.startupNameTa} *</label>
                <input name="name_ta" required className="dsf-input" />
              </div>
              <div>
                <label className="dsf-label">{t.forms.taglineEn} *</label>
                <input name="tagline_en" required className="dsf-input" />
              </div>
              <div>
                <label className="dsf-label">{t.forms.taglineTa} *</label>
                <input name="tagline_ta" required className="dsf-input" />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="dsf-label">{t.common.industry} *</label>
                <select name="industry" required className="dsf-input">
                  {STARTUP_INDUSTRIES.map((i) => (
                    <option key={i.id} value={i.id}>{pickLang(lang, i.en, i.ta)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="dsf-label">{t.common.stage} *</label>
                <select name="stage" required className="dsf-input">
                  {STARTUP_STAGES.map((s) => (
                    <option key={s.id} value={s.id}>{pickLang(lang, s.en, s.ta)}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label className="dsf-label">{t.common.location} *</label>
                <input name="location" defaultValue="Dharmapuri" required className="dsf-input" />
              </div>
              <div>
                <label className="dsf-label">{t.forms.teamSize} *</label>
                <input name="team_size" type="number" min={1} defaultValue={1} required className="dsf-input" />
              </div>
              <div>
                <label className="dsf-label">{t.forms.foundedYear}</label>
                <input name="founded_year" type="number" min={1990} max={2030} className="dsf-input" />
              </div>
            </div>

            <div>
              <label className="dsf-label">{t.forms.descriptionEn} *</label>
              <textarea name="description_en" rows={3} required minLength={20} className="dsf-input" />
            </div>
            <div>
              <label className="dsf-label">{t.forms.descriptionTa} *</label>
              <textarea name="description_ta" rows={3} required minLength={10} className="dsf-input" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="dsf-label">{t.forms.problemEn}</label>
                <textarea name="problem_en" rows={2} className="dsf-input" />
              </div>
              <div>
                <label className="dsf-label">{t.forms.solutionEn}</label>
                <textarea name="solution_en" rows={2} className="dsf-input" />
              </div>
              <div>
                <label className="dsf-label">{t.forms.fullName} *</label>
                <input name="founder_name" required className="dsf-input" />
              </div>
              <div>
                <label className="dsf-label">{t.forms.contactEmail} *</label>
                <input name="contact_email" type="email" required className="dsf-input" />
              </div>
              <div className="sm:col-span-2">
                <label className="dsf-label">{t.forms.website}</label>
                <input name="website_url" type="url" placeholder="https://" className="dsf-input" />
              </div>
              <div>
                <label className="dsf-label">{t.forms.logoFile}</label>
                <input name="logo" type="file" accept="image/jpeg,image/png,image/webp" className="dsf-input" />
              </div>
              <div>
                <label className="dsf-label">{t.forms.pitchDeck}</label>
                <input name="pitch_deck" type="file" accept="application/pdf" className="dsf-input" />
              </div>
            </div>

            <button type="submit" disabled={submitting} className="dsf-btn-primary w-full py-3.5">
              {submitting ? t.common.submitting : t.common.submit}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
