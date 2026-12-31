"use client";

import { AlertTriangle } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

export function PageHero({
  badge,
  title,
  subtitle,
  children,
}: {
  badge?: string;
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-dsc-forest py-10 text-white sm:py-16 lg:py-20">
      <div className="hero-dot-pattern absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-dsc-orange/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" />
      <div className="dsc-container relative">
        {badge && (
          <span className="inline-flex max-w-full items-center rounded-full border border-orange-300/40 bg-orange-500/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-orange-100 leading-snug sm:px-3.5 sm:text-xs sm:tracking-wider">
            {badge}
          </span>
        )}
        <h1 className="mt-3.5 max-w-3xl font-display text-[28px] font-extrabold leading-[1.2] tracking-tight sm:mt-4 sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-emerald-50/90 sm:mt-4 sm:text-base lg:text-lg">
          {subtitle}
        </p>
        {children && <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function DemoNoticeBanner() {
  const { t } = useLanguage();
  return (
    <div className="dsc-container pt-6">
      <div
        role="note"
        className="flex items-start gap-3 rounded-2xl border border-orange-200 bg-dsc-orange-soft px-4 py-3 text-sm text-orange-950"
      >
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-dsc-orange" aria-hidden="true" />
        <p>{t.common.demoBanner}</p>
      </div>
    </div>
  );
}
