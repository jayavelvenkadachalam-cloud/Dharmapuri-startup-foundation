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
    <section className="relative overflow-hidden bg-dsf-navy py-14 text-white sm:py-18">
      <div className="hero-grid-pattern absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-dsf-cyan/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-dsf-blue/25 blur-3xl" />
      <div className="dsf-container relative">
        {badge && (
          <span className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-200">
            {badge}
          </span>
        )}
        <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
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
    <div className="dsf-container pt-6">
      <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-3 text-sm text-amber-950">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-dsf-orange-dark" />
        <p>{t.common.demoBanner}</p>
      </div>
    </div>
  );
}
