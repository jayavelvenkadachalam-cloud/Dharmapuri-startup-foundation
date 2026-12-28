"use client";

import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { DsfLogo } from "./DsfLogo";

export function Footer() {
  const { lang, t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-dsf-navy-dark text-slate-200">
      <div className="dsf-container py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <DsfLogo inverted />
            <p className="text-sm leading-relaxed text-slate-400">
              {t.footer.description}
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-dsf-gold/30 bg-dsf-gold/10 px-3 py-1 text-xs font-medium text-dsf-gold-light">
              <ShieldCheck className="h-3.5 w-3.5" />
              {lang === "ta" ? "தர்மபுரி • தனியுரிமை முதன்மை" : "Dharmapuri • Privacy-First Network"}
            </span>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-dsf-gold-light">
              {lang === "ta" ? "சமூகங்களை ஆராய்க" : "Explore Communities"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/communities" className="text-slate-400 transition hover:text-white">{lang === "ta" ? "அனைத்து சமூகங்கள்" : "All Communities"}</Link></li>
              <li><Link href="/communities/public" className="text-slate-400 transition hover:text-white">{lang === "ta" ? "பொது சமூகங்கள்" : "Public Communities"}</Link></li>
              <li><Link href="/communities/private" className="text-slate-400 transition hover:text-white">{lang === "ta" ? "தனிப்பட்ட சமூகங்கள்" : "Private Communities"}</Link></li>
              <li><Link href="/communities/collaborative" className="text-slate-400 transition hover:text-white">{lang === "ta" ? "கூட்டு சமூகங்கள்" : "Collaborative Communities"}</Link></li>
              <li><Link href="/communities/locations" className="text-slate-400 transition hover:text-white">{lang === "ta" ? "இட அடிப்படையிலான மையங்கள்" : "Location-Based Hubs"}</Link></li>
              <li><Link href="/communities/categories" className="text-slate-400 transition hover:text-white">{lang === "ta" ? "தொழில் பிரிவுகள்" : "Professional Categories"}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-dsf-gold-light">
              {lang === "ta" ? "தளத்தின் செயல்பாடு" : "Platform & Features"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/members" className="text-slate-400 transition hover:text-white">{lang === "ta" ? "உறுப்பினர் அடைவு" : "Member Directory"}</Link></li>
              <li><Link href="/members/karthik-subramanian" className="text-slate-400 transition hover:text-white">{lang === "ta" ? "சுயவிவரம் & தனியுரிமை" : "Profiles & Privacy"}</Link></li>
              <li><Link href="/qr/priya-narayanan" className="text-slate-400 transition hover:text-white">{lang === "ta" ? "வணிக QR சுயவிவரங்கள்" : "Business QR Profiles"}</Link></li>
              <li><Link href="/assistant" className="text-slate-400 transition hover:text-white">{lang === "ta" ? "AI வணிக உதவியாளர்" : "AI Business Assistant"}</Link></li>
              <li><Link href="/membership" className="text-slate-400 transition hover:text-white">{lang === "ta" ? "உறுப்பினர் திட்டங்கள்" : "Membership Plans"}</Link></li>
              <li><Link href="/#faq" className="text-slate-400 transition hover:text-white">{lang === "ta" ? "அடிக்கடி கேட்கப்படும் கேள்விகள்" : "FAQ"}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-dsf-gold-light">
              {t.footer.contactHeading}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-dsf-gold" />
                <span>{t.footer.addressPlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-dsf-cyan" />
                <span>{t.footer.emailPlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-dsf-cyan" />
                <span>{t.footer.phonePlaceholder}</span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs">
              <Link href="/privacy" className="text-slate-500 hover:text-white">{t.footer.privacy}</Link>
              <Link href="/terms" className="text-slate-500 hover:text-white">{t.footer.terms}</Link>
              <Link href="/disclaimer" className="text-slate-500 hover:text-white">{t.footer.disclaimer}</Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {year} {t.footer.copyright}</p>
          <p className="font-medium text-slate-400">
            {lang === "ta"
              ? "இணைக்கவும் • ஒத்துழைக்கவும் • பகிரவும் • வளரவும்"
              : "Connect  •  Collaborate  •  Exchange  •  Grow"}
          </p>
        </div>
      </div>
    </footer>
  );
}
