"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { submitContactEnquiry, type ActionResult } from "@/lib/actions/forms";
import { PageHero } from "@/components/layout/PageChrome";

export default function ContactPage() {
  const { lang, t } = useLanguage();
  const [enquiryType, setEnquiryType] = useState<"general" | "partnership" | "mentor_interest">("general");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ActionResult | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const res = await submitContactEnquiry(new FormData(e.currentTarget));
    setResult(res);
    setSubmitting(false);
    if (res.ok) e.currentTarget.reset();
  }

  return (
    <div>
      <PageHero
        badge={t.nav.contact}
        title={lang === "ta" ? "தொடர்பு கொள்ள" : "Contact Dharmapuri Startup Foundation"}
        subtitle={
          lang === "ta"
            ? "பொதுவான கேள்விகள், கூட்டாண்மை வாய்ப்புகள் அல்லது வழிகாட்டல் ஆர்வத்திற்காக எங்களைத் தொடர்பு கொள்ளவும்."
            : "Reach out for general enquiries, partnership discussions, or mentor interest. Placeholder contact details below are editable."
        }
      />

      <section className="dsf-container py-12">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <div className="dsf-card p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-dsf-navy">{t.footer.contactHeading}</h2>
              <div className="flex items-start gap-3 text-sm text-dsf-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-dsf-orange-dark" />
                <span>{t.footer.addressPlaceholder}</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-dsf-muted">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-dsf-blue" />
                <span>{t.footer.emailPlaceholder}</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-dsf-muted">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-dsf-cyan-dark" />
                <span>{t.footer.phonePlaceholder}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 dsf-card p-6 sm:p-8">
            <div className="flex flex-wrap gap-2">
              {([
                { id: "general", en: "General Enquiry", ta: "பொது விசாரணை" },
                { id: "partnership", en: "Partnership", ta: "கூட்டாண்மை" },
                { id: "mentor_interest", en: "Mentor Interest", ta: "வழிகாட்டி ஆர்வம்" },
              ] as const).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setEnquiryType(tab.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    enquiryType === tab.id ? "bg-dsf-navy text-white" : "bg-dsf-surface text-dsf-navy hover:bg-slate-200"
                  }`}
                >
                  {lang === "ta" ? tab.ta : tab.en}
                </button>
              ))}
            </div>

            {result && (
              <div className={`mt-5 flex items-start gap-2 rounded-xl border p-3 text-sm ${result.ok ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-rose-200 bg-rose-50 text-rose-900"}`}>
                {result.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />}
                <span>{lang === "ta" ? result.messageTa : result.messageEn}</span>
              </div>
            )}

            <form onSubmit={onSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
              <input type="hidden" name="enquiry_type" value={enquiryType} />
              <div><label className="dsf-label">{t.forms.fullName} *</label><input name="full_name" required className="dsf-input" /></div>
              <div><label className="dsf-label">{t.forms.email} *</label><input name="email" type="email" required className="dsf-input" /></div>
              <div><label className="dsf-label">{t.forms.phone}</label><input name="phone" className="dsf-input" /></div>
              <div><label className="dsf-label">{t.forms.organization}</label><input name="organization" className="dsf-input" /></div>
              <div className="sm:col-span-2"><label className="dsf-label">{t.forms.subject} *</label><input name="subject" required className="dsf-input" /></div>
              <div className="sm:col-span-2"><label className="dsf-label">{t.forms.message} *</label><textarea name="message" rows={4} minLength={10} required className="dsf-input" /></div>
              <div className="sm:col-span-2">
                <button type="submit" disabled={submitting} className="dsf-btn-primary">
                  {submitting ? t.common.submitting : t.common.submit}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
