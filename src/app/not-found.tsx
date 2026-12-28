"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="dsf-container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <div className="font-display text-7xl font-extrabold text-dsf-blue/20">{t.notFound.code}</div>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-dsf-navy">{t.notFound.title}</h1>
      <p className="mt-2 max-w-md text-sm text-dsf-muted">{t.notFound.subtitle}</p>
      <Link href="/" className="dsf-btn-primary mt-6">
        {t.notFound.cta}
      </Link>
    </div>
  );
}
