"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { PageHero } from "@/components/layout/PageChrome";
import { Card } from "@/components/ui/primitives";
import { validateUploadFile } from "@/lib/utils";

export default function StartupApplicationPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const file = fd.get("pitch_deck");
    if (file instanceof File && file.size > 0) {
      const check = validateUploadFile(file, "document");
      if (!check.ok) {
        setError(isTa ? check.errorTa : check.errorEn);
        return;
      }
    }
    setSubmitted(true);
    e.currentTarget.reset();
  }

  return (
    <div className="bg-dsc-cream">
      <PageHero
        badge={isTa ? "ஸ்டார்ட்அப் விண்ணப்பம்" : "Startup Application"}
        title={isTa ? "இன்குபேஷன் விண்ணப்பப் படிவம்" : "Apply for Incubation & Support"}
        subtitle={
          isTa
            ? "உங்கள் ஸ்டார்ட்அப் விவரங்களைப் பாதுகாப்பாகச் சமர்ப்பிக்கவும். (சுயாதீன சமூக முயற்சி — அங்கீகரிக்கப்பட்ட அரசு இன்குபேட்டர் அல்ல.)"
            : "Complete the application below to share your venture with Dharmapuri Startup Club reviewers."
        }
      />

      <section className="dsc-container py-12">
        <Card className="mx-auto max-w-3xl p-6 sm:p-10">
          {error && (
            <div role="alert" className="mb-5 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-900">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}
          {submitted && (
            <div role="status" className="mb-5 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {isTa
                  ? "உங்கள் விண்ணப்பம் மாதிரி பயன்முறையில் சரிபார்க்கப்பட்டது! நிலை: Pending (Review)."
                  : "Application validated in demo mode! Example status assigned: Pending. Connect Supabase to persist applications."}
              </span>
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label htmlFor="a-founder" className="dsc-label">Founder Name *</label><input id="a-founder" name="founder_name" required className="dsc-input" /></div>
              <div><label htmlFor="a-email" className="dsc-label">Email *</label><input id="a-email" name="email" type="email" required className="dsc-input" /></div>
              <div><label htmlFor="a-phone" className="dsc-label">Phone *</label><input id="a-phone" name="phone" required className="dsc-input" /></div>
              <div><label htmlFor="a-startup" className="dsc-label">Startup Name *</label><input id="a-startup" name="startup_name" required className="dsc-input" /></div>
              <div><label htmlFor="a-web" className="dsc-label">Startup Website (Optional)</label><input id="a-web" name="website" type="url" placeholder="https://" className="dsc-input" /></div>
              <div>
                <label htmlFor="a-sector" className="dsc-label">Sector *</label>
                <select id="a-sector" name="sector" required className="dsc-input">
                  <option>Agriculture &amp; AgriTech</option>
                  <option>Food Processing</option>
                  <option>AI &amp; Software</option>
                  <option>Education &amp; EdTech</option>
                  <option>Healthcare</option>
                  <option>Manufacturing &amp; Engineering</option>
                  <option>Tourism &amp; Rural Innovation</option>
                  <option>Social / Inclusive Innovation</option>
                  <option>Clean Technology</option>
                </select>
              </div>
            </div>

            <div><label htmlFor="a-prob" className="dsc-label">Problem Statement *</label><textarea id="a-prob" name="problem" rows={3} required className="dsc-input" /></div>
            <div><label htmlFor="a-sol" className="dsc-label">Solution *</label><textarea id="a-sol" name="solution" rows={3} required className="dsc-input" /></div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="a-stage" className="dsc-label">Startup Stage *</label>
                <select id="a-stage" name="stage" required className="dsc-input">
                  <option>Idea</option>
                  <option>Prototype</option>
                  <option>MVP</option>
                  <option>Early Revenue</option>
                  <option>Growth</option>
                </select>
              </div>
              <div><label htmlFor="a-team" className="dsc-label">Team Size *</label><input id="a-team" name="team_size" type="number" min={1} defaultValue={1} required className="dsc-input" /></div>
              <div>
                <label htmlFor="a-dpiit" className="dsc-label">DPIIT Recognition</label>
                <select id="a-dpiit" name="dpiit" className="dsc-input">
                  <option>Not yet</option>
                  <option>Applied</option>
                  <option>Recognized</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div><label htmlFor="a-bm" className="dsc-label">Business Model *</label><input id="a-bm" name="business_model" required placeholder="B2B, B2C, SaaS, Marketplace..." className="dsc-input" /></div>
              <div><label htmlFor="a-fund" className="dsc-label">Funding Requirement (Optional)</label><input id="a-fund" name="funding_req" placeholder="e.g., Bootstrapping / Seed" className="dsc-input" /></div>
            </div>

            <div>
              <label htmlFor="a-deck" className="dsc-label">Pitch Deck Upload (PDF only, max 5 MB)</label>
              <input id="a-deck" name="pitch_deck" type="file" accept="application/pdf" className="dsc-input" />
            </div>

            <div><label htmlFor="a-extra" className="dsc-label">Additional Information</label><textarea id="a-extra" name="notes" rows={2} className="dsc-input" /></div>

            <label className="flex items-start gap-2.5 text-xs text-dsc-muted">
              <input type="checkbox" required className="mt-0.5 h-4 w-4 rounded border-dsc-border text-dsc-forest" />
              <span>
                I consent to Dharmapuri Startup Club reviewing this application under the{" "}
                <Link href="/privacy" className="font-semibold text-dsc-forest underline">Privacy Policy</Link>.
              </span>
            </label>

            <button type="submit" className="dsc-btn-primary w-full py-3.5">
              {isTa ? "விண்ணப்பத்தைச் சமர்ப்பிக்கவும்" : "Submit Startup Application"}
            </button>
          </form>
        </Card>
      </section>
    </div>
  );
}
