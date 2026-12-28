"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { REGIONAL_HUBS, TALUK_HUBS } from "@/lib/data/communityDemo";

export default function LocationCommunitiesPage() {
  const { lang } = useLanguage();
  const [activeRegion, setActiveRegion] = useState("DPI");
  const region = REGIONAL_HUBS.find((r) => r.id === activeRegion) || REGIONAL_HUBS[0];

  return (
    <div className="min-h-screen bg-dsf-surface">
      <section className="bg-dsf-midnight py-16 text-white">
        <div className="dsf-container max-w-3xl">
          <span className="dsf-kicker-dark">
            {lang === "ta" ? "இட அடிப்படையிலான சமூகங்கள்" : "Location-Based Communities"}
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            {lang === "ta"
              ? "ஒவ்வொரு ஊருக்கும் ஒரு வணிக மையம்"
              : "Every place you work has a local hub"}
          </h1>
          <p className="mt-3 text-base text-slate-300">
            Start locally across Dharmapuri district&apos;s taluks and connect outward into Tamil Nadu and Indian startup hubs.
          </p>
        </div>
      </section>

      <section className="dsf-container py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TALUK_HUBS.map((hub) => (
            <Link
              key={hub.id}
              href="/communities"
              className="dsf-card flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <MapPin className="h-4 w-4 text-dsf-gold-dark" />
                  <span className="rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 text-[10px] font-bold text-cyan-800">
                    {hub.status}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-lg font-bold text-dsf-midnight">
                  {lang === "ta" ? hub.ta : hub.name}
                </h2>
                <p className="mt-1 text-xs text-dsf-muted">{hub.focus}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-dsf-border pt-3 text-xs">
                <span className="text-slate-500">{hub.sampleCount} demo members</span>
                <span className="font-semibold text-dsf-blue">Explore →</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Interactive regional hierarchy (inspired by REA launch-towns chip switcher) */}
        <div className="mt-14 rounded-3xl border border-dsf-border bg-white p-6 shadow-soft sm:p-8">
          <h2 className="font-display text-2xl font-bold text-dsf-midnight">
            Regional Hub Roadmap
          </h2>
          <p className="mt-1 text-sm text-dsf-muted">
            Switch between district, state, and national expansion hubs.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {REGIONAL_HUBS.map((r) => (
              <button
                key={r.id}
                type="button"
                aria-pressed={activeRegion === r.id}
                onClick={() => setActiveRegion(r.id)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  activeRegion === r.id
                    ? "border-dsf-midnight bg-dsf-midnight text-dsf-gold-light"
                    : "border-dsf-border bg-dsf-surface text-dsf-midnight hover:border-dsf-gold"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-dsf-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-dsf-surface text-xs uppercase tracking-wider text-dsf-muted">
                <tr>
                  <th className="px-5 py-3">{region.division}</th>
                  <th className="px-5 py-3">Town / City Hub</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dsf-border bg-white">
                {region.rows.map(([div, city]) => (
                  <tr key={`${div}-${city}`} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium text-dsf-midnight">{div}</td>
                    <td className="px-5 py-3 text-slate-600">{city}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex justify-end">
            <Link href="/members" className="dsf-btn-primary">
              Browse Member Directory
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
