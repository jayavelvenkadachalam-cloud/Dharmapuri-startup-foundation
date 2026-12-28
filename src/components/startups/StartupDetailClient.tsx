"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink, MapPin, Users } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { STARTUP_INDUSTRIES, STARTUP_STAGES, type Startup } from "@/lib/types";
import { pickLang, safeUrl } from "@/lib/utils";
import { DemoNoticeBanner } from "@/components/layout/PageChrome";

export function StartupDetailClient({ startup }: { startup: Startup }) {
  const { lang, t } = useLanguage();
  const ind = STARTUP_INDUSTRIES.find((i) => i.id === startup.industry);
  const st = STARTUP_STAGES.find((s) => s.id === startup.stage);
  const validWebsite = safeUrl(startup.website_url);

  return (
    <div>
      {startup.is_demo && <DemoNoticeBanner />}
      <div className="dsf-container py-10">
        <Link href="/startups" className="inline-flex items-center gap-1.5 text-sm font-medium text-dsf-blue hover:underline">
          <ArrowLeft className="h-4 w-4" />
          {t.common.back}
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            <div className="overflow-hidden rounded-3xl border border-dsf-border bg-white shadow-card">
              {startup.cover_image_url && (
                <img
                  src={startup.cover_image_url}
                  alt={pickLang(lang, startup.name_en, startup.name_ta)}
                  className="h-64 w-full object-cover sm:h-80"
                />
              )}
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  {startup.is_demo && <span className="dsf-badge-demo">{t.brand.demoBadge}</span>}
                  <span className="rounded-full bg-dsf-blue/10 px-3 py-0.5 text-xs font-semibold text-dsf-blue">
                    {ind ? pickLang(lang, ind.en, ind.ta) : startup.industry}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-medium text-slate-700">
                    {st ? pickLang(lang, st.en, st.ta) : startup.stage}
                  </span>
                </div>
                <h1 className="mt-4 font-display text-3xl font-extrabold text-dsf-navy sm:text-4xl">
                  {pickLang(lang, startup.name_en, startup.name_ta)}
                </h1>
                <p className="mt-2 text-lg text-dsf-muted">
                  {pickLang(lang, startup.tagline_en, startup.tagline_ta)}
                </p>
                <p className="mt-6 text-sm leading-relaxed text-slate-700 whitespace-pre-line">
                  {pickLang(lang, startup.description_en, startup.description_ta)}
                </p>
              </div>
            </div>

            {(startup.problem_en || startup.solution_en) && (
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="dsf-card p-6">
                  <h2 className="font-display text-lg font-bold text-dsf-navy">
                    {lang === "ta" ? "பிரச்சினை" : "Problem"}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-dsf-muted">
                    {pickLang(lang, startup.problem_en, startup.problem_ta)}
                  </p>
                </div>
                <div className="dsf-card p-6">
                  <h2 className="font-display text-lg font-bold text-dsf-navy">
                    {lang === "ta" ? "தீர்வு" : "Solution"}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-dsf-muted">
                    {pickLang(lang, startup.solution_en, startup.solution_ta)}
                  </p>
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="dsf-card p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-dsf-navy">
                {lang === "ta" ? "சுருக்க விவரங்கள்" : "Snapshot"}
              </h2>
              <div className="space-y-3 text-sm text-dsf-muted">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {t.common.location}</span>
                  <span className="font-semibold text-dsf-navy">{startup.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4" /> {t.forms.teamSize}</span>
                  <span className="font-semibold text-dsf-navy">{startup.team_size || 1}</span>
                </div>
                {startup.founded_year && (
                  <div className="flex items-center justify-between">
                    <span>{lang === "ta" ? "தொடங்கிய ஆண்டு" : "Founded"}</span>
                    <span className="font-semibold text-dsf-navy">{startup.founded_year}</span>
                  </div>
                )}
              </div>
              {validWebsite && (
                <a href={validWebsite} target="_blank" rel="noopener noreferrer" className="dsf-btn-primary w-full">
                  {lang === "ta" ? "இணையதளம் செல்க" : "Visit Website"}
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              <Link href="/contact" className="dsf-btn-secondary w-full">
                {lang === "ta" ? "DSF மூலம் தொடர்பு கொள்ள" : "Connect via DSF"}
              </Link>
            </div>

            {startup.founders && startup.founders.length > 0 && (
              <div className="dsf-card p-6">
                <h2 className="font-display text-lg font-bold text-dsf-navy">
                  {lang === "ta" ? "நிறுவனர்கள்" : "Founders"}
                </h2>
                <ul className="mt-4 space-y-3">
                  {startup.founders.map((f) => (
                    <li key={f.id} className="rounded-xl bg-dsf-surface p-3">
                      <div className="text-sm font-semibold text-dsf-navy">{f.name}</div>
                      <div className="text-xs text-dsf-muted">{pickLang(lang, f.role_title_en, f.role_title_ta)}</div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
