"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

export function MenuTicker() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";

  const items = isTa
    ? [
        { label: "ஸ்டார்ட்அப் இன்குபேஷன்", href: "/incubation" },
        { label: "வழிகாட்டி பட்டியல்", href: "/mentorship" },
        { label: "பெண் தொழில்முனைவோர்", href: "/women-entrepreneurs" },
        { label: "உள்ளடக்கிய புதுமை", href: "/inclusive-innovation" },
        { label: "நிகழ்வுகள் & பிட்ச் இரவு", href: "/events" },
        { label: "அரசு திட்டங்கள் & வளங்கள்", href: "/resources" },
        { label: "சமூகத்தில் இணையுங்கள்", href: "/join" },
        { label: "சுயாதீன சமூக முயற்சி", href: "/about" },
      ]
    : [
        { label: "Startup Incubation", href: "/incubation" },
        { label: "Mentor Directory", href: "/mentorship" },
        { label: "Women Entrepreneurs", href: "/women-entrepreneurs" },
        { label: "Inclusive Innovation", href: "/inclusive-innovation" },
        { label: "Events & Pitch Night", href: "/events" },
        { label: "Official Schemes & Resources", href: "/resources" },
        { label: "Join the Community", href: "/join" },
        { label: "Independent Community Initiative", href: "/about" },
      ];

  // Duplicate items once for seamless infinite marquee loop
  const loop = [...items, ...items];

  return (
    <div
      className="dsc-marquee-wrapper relative overflow-hidden border-b border-emerald-900/20 bg-dsc-forest text-emerald-50"
      aria-label={isTa ? "விரைவு வழிசெலுத்தல் பட்டியல்" : "Quick links scrolling ticker"}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-dsc-forest to-transparent sm:w-12" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-dsc-forest to-transparent sm:w-12" />

      <div className="dsc-marquee-track py-1.5">
        {loop.map((item, idx) => (
          <Link
            key={`${item.href}-${idx}`}
            href={item.href}
            tabIndex={idx >= items.length ? -1 : undefined}
            aria-hidden={idx >= items.length ? true : undefined}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap px-4 text-[11px] font-medium tracking-wide text-emerald-50/95 transition hover:text-orange-200 sm:px-5 sm:text-xs"
          >
            <Sparkles className="h-3 w-3 shrink-0 text-orange-300" aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
