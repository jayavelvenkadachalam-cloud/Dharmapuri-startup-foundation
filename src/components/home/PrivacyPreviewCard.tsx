"use client";

import { useState } from "react";
import { BadgeCheck, Eye, EyeOff, Lock, Mail, MapPin, Phone, ShieldCheck, Unlock } from "lucide-react";

interface PrivacyPreviewCardProps {
  lang: "en" | "ta";
}

export function PrivacyPreviewCard({ lang }: PrivacyPreviewCardProps) {
  const [mode, setMode] = useState<"public" | "private">("private");

  const isPublic = mode === "public";

  return (
    <div className="rounded-3xl border border-dsf-border bg-white p-6 shadow-soft sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dsf-border pb-5">
        <div>
          <span className="dsf-badge-demo mb-2">
            {lang === "ta" ? "மாதிரி சுயவிவரம்" : "DEMO PROFILE PREVIEW"}
          </span>
          <h3 className="font-display text-lg font-bold text-dsf-midnight">
            {lang === "ta" ? "தனியுரிமை மாறுதலை முயற்சிக்கவும்" : "Try the Privacy Toggle"}
          </h3>
        </div>

        <div className="inline-flex rounded-xl border border-dsf-border bg-dsf-surface p-1">
          <button
            type="button"
            onClick={() => setMode("public")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              isPublic
                ? "bg-dsf-midnight text-white shadow-sm"
                : "text-dsf-muted hover:text-dsf-midnight"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            {lang === "ta" ? "பொது" : "Public View"}
          </button>
          <button
            type="button"
            onClick={() => setMode("private")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              !isPublic
                ? "bg-dsf-midnight text-white shadow-sm"
                : "text-dsf-muted hover:text-dsf-midnight"
            }`}
          >
            <EyeOff className="h-3.5 w-3.5" />
            {lang === "ta" ? "தனிப்பட்டது" : "Private View"}
          </button>
        </div>
      </div>

      {/* Simulated Profile */}
      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-dsf-midnight to-dsf-indigo text-xl font-bold text-dsf-gold-light shadow-sm">
          KS
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-display text-xl font-bold text-dsf-midnight">
              Karthik Subramanian
            </h4>
            <span className="inline-flex items-center gap-1 rounded-full bg-cyan-50 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-800 border border-cyan-200">
              <BadgeCheck className="h-3.5 w-3.5" />
              {lang === "ta" ? "சரிபார்க்கப்பட்டது" : "Sample Verified"}
            </span>
          </div>
          <p className="mt-1 text-sm font-medium text-slate-700">
            {lang === "ta"
              ? "நிறுவனர் • வேளாண் விநியோக சங்கிலி & குளிர்பதன கிடங்கு"
              : "Founder • Agri Supply-Chain & Cold Storage"}
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-xs text-dsf-muted">
            <MapPin className="h-3.5 w-3.5 text-dsf-gold-dark" />
            {lang === "ta" ? "பாலக்கோடு, தர்மபுரி" : "Palacode, Dharmapuri"}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {lang === "ta"
              ? "தர்மபுரி மாம்பழம் மற்றும் தக்காளி விவசாயிகளை நேரடி கொள்முதல் மையங்களுடன் இணைக்கும் தொழில்முனைவோர்."
              : "Helping local mango and tomato growers connect directly with regional processors and retail buyers."}
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div
              className={`flex items-center gap-3 rounded-xl border p-3.5 text-sm transition ${
                isPublic
                  ? "border-emerald-200 bg-emerald-50/60 text-emerald-950"
                  : "border-slate-200 bg-slate-50 text-slate-500"
              }`}
            >
              {isPublic ? (
                <Unlock className="h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <Lock className="h-4 w-4 shrink-0 text-slate-400" />
              )}
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wide opacity-75">
                  <Phone className="mr-1 inline h-3 w-3" />
                  {lang === "ta" ? "தொலைபேசி" : "Phone"}
                </div>
                <div className="truncate font-semibold">
                  {isPublic ? "+91 98XXX XXXXX (Sample)" : lang === "ta" ? "கோரிக்கை ஏற்கும் வரை மறைவு" : "Hidden until connected"}
                </div>
              </div>
            </div>

            <div
              className={`flex items-center gap-3 rounded-xl border p-3.5 text-sm transition ${
                isPublic
                  ? "border-emerald-200 bg-emerald-50/60 text-emerald-950"
                  : "border-slate-200 bg-slate-50 text-slate-500"
              }`}
            >
              {isPublic ? (
                <Unlock className="h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <Lock className="h-4 w-4 shrink-0 text-slate-400" />
              )}
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wide opacity-75">
                  <Mail className="mr-1 inline h-3 w-3" />
                  {lang === "ta" ? "மின்னஞ்சல்" : "Email"}
                </div>
                <div className="truncate font-semibold">
                  {isPublic ? "karthik@example.org" : lang === "ta" ? "கோரிக்கை ஏற்கும் வரை மறைவு" : "Hidden until connected"}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 shrink-0 text-dsf-cyan-dark" />
            {isPublic
              ? lang === "ta"
                ? "பொது அமைப்பில் கூட, நீங்கள் அனுமதித்த தகவல்கள் மட்டுமே காண்பிக்கப்படும்."
                : "Even in Public mode, only fields you explicitly opt in to share are shown."
              : lang === "ta"
              ? "தனிப்பட்ட அமைப்பில், உங்கள் அனுமதி பெற்ற இணைப்புகள் மட்டுமே தொடர்பு கொள்ள முடியும்."
              : "In Private mode, visitors must send a network request and receive your approval first."}
          </div>
        </div>
      </div>
    </div>
  );
}
