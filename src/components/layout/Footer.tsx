"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { DsfLogo } from "./DsfLogo";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dsc-forest-deep text-emerald-50">
      <div className="dsc-container py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <DsfLogo inverted />
            <p className="text-sm leading-relaxed text-emerald-100/85">{t.footer.description}</p>
            <span className="inline-flex items-center rounded-full border border-orange-300/35 bg-orange-500/15 px-3 py-1 text-xs font-medium text-orange-100">
              {t.brand.newInitiative}
            </span>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/about" className="text-emerald-100/85 hover:text-orange-200">{t.nav.about}</Link></li>
              <li><Link href="/programs" className="text-emerald-100/85 hover:text-orange-200">{t.nav.programs}</Link></li>
              <li><Link href="/incubation" className="text-emerald-100/85 hover:text-orange-200">{t.nav.incubation}</Link></li>
              <li><Link href="/events" className="text-emerald-100/85 hover:text-orange-200">{t.nav.events}</Link></li>
              <li><Link href="/news" className="text-emerald-100/85 hover:text-orange-200">{t.nav.news}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.community}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/mentorship" className="text-emerald-100/85 hover:text-orange-200">{t.nav.mentorship}</Link></li>
              <li><Link href="/women-entrepreneurs" className="text-emerald-100/85 hover:text-orange-200">{t.nav.women}</Link></li>
              <li><Link href="/inclusive-innovation" className="text-emerald-100/85 hover:text-orange-200">{t.nav.inclusive}</Link></li>
              <li><Link href="/community" className="text-emerald-100/85 hover:text-orange-200">{t.nav.community}</Link></li>
              <li><Link href="/resources" className="text-emerald-100/85 hover:text-orange-200">{t.nav.resources}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.contactHeading}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-emerald-100/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-300" aria-hidden="true" />
                <span>{t.footer.addressPlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange-300" aria-hidden="true" />
                <span>{t.footer.emailPlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange-300" aria-hidden="true" />
                <span>{t.footer.phonePlaceholder}</span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs">
              <Link href="/faqs" className="text-emerald-200 hover:text-white">{t.nav.faqs}</Link>
              <Link href="/privacy" className="text-emerald-200 hover:text-white">{t.footer.privacy}</Link>
              <Link href="/terms" className="text-emerald-200 hover:text-white">{t.footer.terms}</Link>
              <Link href="/accessibility" className="text-emerald-200 hover:text-white">{t.footer.accessibility}</Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-center text-xs text-emerald-200/80">
          © {year} {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
