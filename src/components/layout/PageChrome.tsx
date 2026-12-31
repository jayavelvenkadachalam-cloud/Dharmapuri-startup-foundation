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
    <section className="relative overflow-hidden bg-dsc-forest py-14 text-white sm:py-20">
      <div className="hero-dot-pattern absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-dsc-orange/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" />
      <div className="dsc-container relative">
        {badge && (
          <span className="inline-flex items-center rounded-full border border-orange-300/40 bg-orange-500/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-100">
            {badge}
          </span>
        )}
        <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-emerald-50/90 sm:text-lg">
          {subtitle}
        </p>
        {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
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
