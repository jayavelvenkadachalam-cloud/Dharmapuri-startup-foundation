"use client";

import { ExternalLink, ShieldAlert } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import type { FundingOpportunity } from "@/lib/types";
import { pickLang, safeUrl } from "@/lib/utils";
import { DemoNoticeBanner, PageHero } from "@/components/layout/PageChrome";

export function FundingClient({ items, isDemo }: { items: FundingOpportunity[]; isDemo: boolean }) {
  const { lang, t } = useLanguage();
  return (
    <div>
      <PageHero
        badge={t.nav.funding}
        title={lang === "ta" ? "நிதி மற்றும் மானிய வாய்ப்புகள்" : "Funding Opportunities"}
        subtitle={
          lang === "ta"
            ? "அரசு மானியங்கள் மற்றும் கடன் வழிமுறைகளை ஆராய்வதற்கான நடுநிலை தகவல் மையம். DSF எந்த நிதிக்கும் உத்தரவாதம் அளிக்காது."
            : "A neutral information hub to help founders research grants and credit pathways. DSF does not make funding commitments."
        }
      />
      {isDemo && <DemoNoticeBanner />}
      <section className="dsf-container py-12">
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-cyan-200 bg-cyan-50 p-4 text-sm text-cyan-950">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-dsf-cyan-dark" />
          <p>
            {lang === "ta"
              ? "விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ அரசு/நிறுவன இணையதளங்களில் தகுதி மற்றும் காலக்கெடுவை நேரடியாகச் சரிபார்க்கவும்."
              : "Always verify eligibility, terms, and deadlines directly on official scheme portals before applying."}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {items.map((item) => {
            const url = safeUrl(item.application_url);
            return (
              <div key={item.id} className="dsf-card p-6 flex flex-col">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-dsf-blue/10 px-3 py-0.5 text-xs font-semibold text-dsf-blue">{item.funding_type}</span>
                  {item.is_demo && <span className="dsf-badge-demo">{t.brand.demoBadge}</span>}
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-dsf-navy">{pickLang(lang, item.title_en, item.title_ta)}</h2>
                <p className="mt-1 text-xs font-medium text-dsf-cyan-dark">{pickLang(lang, item.provider_en, item.provider_ta)}</p>
                <p className="mt-3 text-sm text-dsf-muted flex-1">{pickLang(lang, item.description_en, item.description_ta)}</p>
                <div className="mt-4 space-y-1.5 border-t border-dsf-border pt-4 text-xs text-slate-600">
                  <div><strong>{lang === "ta" ? "தொகை வரம்பு:" : "Amount Range:"}</strong> {pickLang(lang, item.amount_range_en, item.amount_range_ta)}</div>
                  <div><strong>{lang === "ta" ? "தகுதி:" : "Eligibility:"}</strong> {pickLang(lang, item.eligibility_en, item.eligibility_ta)}</div>
                </div>
                {url && (
                  <a href={url} target="_blank" rel="noopener noreferrer" className="dsf-btn-secondary mt-5 w-full">
                    {lang === "ta" ? "அதிகாரப்பூர்வ இணைப்பு" : "Official Link"} <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
