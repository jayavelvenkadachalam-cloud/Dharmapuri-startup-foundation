"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Lock, MapPin, QrCode, ShieldCheck, Sparkles, Users } from "lucide-react";

interface HeroReelProps {
  lang: "en" | "ta";
}

export function HeroReel({ lang }: HeroReelProps) {
  const slides = [
    {
      tag: lang === "ta" ? "பொது & தனிப்பட்ட சமூகம்" : "Public & Private Communities",
      title: lang === "ta" ? "தர்மபுரி நிறுவனர்கள் மையம்" : "Dharmapuri Founders Circle",
      subtitle:
        lang === "ta"
          ? "சரிபார்க்கப்பட்ட தொழிலதிபர்கள், மாணவர்கள் மற்றும் ஃப்ரீலான்சர்களுக்கான பாதுகாப்பான நெட்வொர்க்."
          : "Curated spaces for founders, local business owners, students, and freelancers.",
      stat: lang === "ta" ? "8 தாலுகா மையங்கள்" : "8 Taluk Hubs",
      icon: Users,
      accent: "from-dsf-cyan/25 to-dsf-blue/30",
      badgeColor: "text-cyan-200 border-cyan-400/30 bg-cyan-500/15",
    },
    {
      tag: lang === "ta" ? "தனியுரிமை பாதுகாப்பு" : "Privacy-First Networking",
      title: lang === "ta" ? "அனுமதி இல்லாமல் தொடர்பு இல்லை" : "Zero Cold-Spam Guarantee",
      subtitle:
        lang === "ta"
          ? "நீங்கள் கோரிக்கையை ஏற்கும் வரை உங்கள் தொலைபேசி மற்றும் மின்னஞ்சல் மறைக்கப்பட்டிருக்கும்."
          : "Your phone number, email, and WhatsApp stay locked until you accept a request.",
      stat: lang === "ta" ? "100% கட்டுப்பாடு" : "Member Controlled",
      icon: ShieldCheck,
      accent: "from-emerald-500/20 to-dsf-cyan/25",
      badgeColor: "text-emerald-200 border-emerald-400/30 bg-emerald-500/15",
    },
    {
      tag: lang === "ta" ? "வணிக QR சுயவிவரம்" : "Business QR & AI Assistant",
      title: lang === "ta" ? "ஒரே ஸ்கேன் மூலம் அறிமுகம்" : "Share Your Story in One Scan",
      subtitle:
        lang === "ta"
          ? "டிஜிட்டல் QR அட்டையுடன் அங்கீகரிக்கப்பட்ட தகவல்களை மட்டுமே பகிரும் AI உதவியாளர்."
          : "Pair your QR card with an AI assistant trained only on approved public facts.",
      stat: lang === "ta" ? "24/7 அறிமுகம்" : "Always Ready",
      icon: QrCode,
      accent: "from-dsf-gold/25 to-amber-600/20",
      badgeColor: "text-dsf-gold-light border-dsf-gold/40 bg-dsf-gold/15",
    },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const active = slides[index];
  const Icon = active.icon;

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      {/* Stacked background card effect */}
      <div className="absolute -inset-2 rotate-2 rounded-3xl border border-white/10 bg-white/5 opacity-60" />
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-dsf-indigo/95 via-dsf-midnight to-dsf-navy-dark p-6 shadow-2xl backdrop-blur-xl sm:p-7">
        <div
          className={`pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gradient-to-br ${active.accent} blur-3xl transition-all duration-500`}
        />

        <div className="relative flex items-center justify-between">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${active.badgeColor}`}
          >
            <Sparkles className="h-3 w-3" />
            {active.tag}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-dsf-gold" />
            Dharmapuri
          </span>
        </div>

        <div className="relative mt-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-dsf-gold-light">
          <Icon className="h-7 w-7" />
        </div>

        <h3 className="relative mt-5 font-display text-2xl font-bold leading-snug text-white">
          {active.title}
        </h3>
        <p className="relative mt-2.5 text-sm leading-relaxed text-slate-300">
          {active.subtitle}
        </p>

        <div className="relative mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400">
              {lang === "ta" ? "நிலை" : "Highlight"}
            </div>
            <div className="mt-1 text-sm font-bold text-dsf-gold-light">{active.stat}</div>
          </div>
          <div className="border-l border-white/10 pl-3">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">
              {lang === "ta" ? "அணுகல்" : "Access"}
            </div>
            <div className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-emerald-300">
              <Lock className="h-3.5 w-3.5" />
              {lang === "ta" ? "பாதுகாப்பானது" : "Privacy-Gated"}
            </div>
          </div>
        </div>

        {/* Carousel controls */}
        <div className="relative mt-6 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {slides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-7 bg-dsf-gold" : "w-2 bg-white/25 hover:bg-white/45"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
              aria-label="Previous highlight"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:border-dsf-gold/50 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % slides.length)}
              aria-label="Next highlight"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:border-dsf-gold/50 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
