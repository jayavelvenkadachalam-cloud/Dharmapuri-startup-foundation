"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { PageHero } from "@/components/layout/PageChrome";

const FAQS = [
  {
    qEn: "Is Dharmapuri Startup Club a government organization?",
    qTa: "தர்மபுரி ஸ்டார்ட்அப் கிளப் ஒரு அரசு அமைப்பா?",
    aEn: "No. Dharmapuri Startup Club is an independent community initiative and is not a government body or officially accredited incubator.",
    aTa: "இல்லை. இது ஒரு சுயாதீன சமூக முயற்சி மட்டுமே; அரசு அமைப்போ அதிகாரப்பூர்வ இன்குபேட்டரோ அல்ல.",
  },
  {
    qEn: "Who can join the community?",
    qTa: "யார் இந்தச் சமூகத்தில் இணையலாம்?",
    aEn: "Entrepreneurs, startup founders, students, mentors, industry professionals, volunteers, and organizations interested in supporting Dharmapuri's ecosystem.",
    aTa: "தொழில்முனைவோர், மாணவர்கள், வழிகாட்டிகள், வல்லுநர்கள், தன்னார்வலர்கள் மற்றும் ஆதரவு அமைப்புகள் அனைவரும் இணையலாம்.",
  },
  {
    qEn: "Are the mentors, events, and statistics on this site real?",
    qTa: "இந்தத் தளத்தில் உள்ள வழிகாட்டிகள் மற்றும் நிகழ்வுகள் உண்மையானவையா?",
    aEn: "Items clearly marked SAMPLE / DEMO are placeholder examples showing how the platform works. Real verified data will replace them as the club launches.",
    aTa: "மாதிரி / டெமோ எனக் குறிக்கப்பட்டவை விளக்கத்திற்கானவை மட்டுமே. உண்மையான தகவல்கள் சரிபார்ப்புக்குப் பின் புதுப்பிக்கப்படும்.",
  },
  {
    qEn: "Does the club support women entrepreneurs and persons with disabilities?",
    qTa: "பெண் தொழில்முனைவோர் மற்றும் மாற்றுத்திறனாளிகளுக்குச் சிறப்பு ஆதரவு உள்ளதா?",
    aEn: "Yes. Inclusion is a core value. We provide dedicated focus pages, bilingual Tamil & English content, and a WCAG 2.1 AA–oriented accessible experience.",
    aTa: "ஆம். அனைவரையும் உள்ளடக்குவது எங்கள் அடிப்படை மதிப்பு. சிறப்பு வழிகாட்டிகள் மற்றும் தமிழ் அணுகல்தன்மை வசதி உள்ளது.",
  },
  {
    qEn: "How do I apply for startup incubation?",
    qTa: "ஸ்டார்ட்அப் இன்குபேஷனுக்கு எவ்வாறு விண்ணப்பிப்பது?",
    aEn: "Visit the Startup Application page (/apply), share your problem, solution, stage, and optional PDF pitch deck, and consent to review.",
    aTa: "ஸ்டார்ட்அப் விண்ணப்பப் பக்கத்தில் (/apply) உங்கள் யோசனை மற்றும் விருப்பமான பிட்ச் டெக்கைப் பதிவேற்றி விண்ணப்பிக்கலாம்.",
  },
];

export default function FaqsPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="bg-dsc-cream">
      <PageHero
        badge="FAQs"
        title={isTa ? "அடிக்கடி கேட்கப்படும் கேள்விகள்" : "Frequently Asked Questions"}
        subtitle={
          isTa
            ? "தர்மபுரி ஸ்டார்ட்அப் கிளப் பற்றிய பொதுவான கேள்விகளுக்குத் தெளிவான பதில்கள்."
            : "Clear answers about Dharmapuri Startup Club, demo data, inclusion, and applications."
        }
      />
      <section className="dsc-container max-w-3xl py-12 space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.qEn} className="rounded-2xl border border-dsc-border bg-white shadow-card overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-display text-base font-bold text-dsc-forest"
              >
                <span>{isTa ? item.qTa : item.qEn}</span>
                <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${isOpen ? "rotate-180 text-dsc-orange" : "text-dsc-muted"}`} aria-hidden="true" />
              </button>
              {isOpen && (
                <div className="border-t border-dsc-border px-6 py-4 text-sm leading-relaxed text-dsc-muted">
                  {isTa ? item.aTa : item.aEn}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
