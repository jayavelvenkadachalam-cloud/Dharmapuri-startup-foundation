"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  Building2,
  ChevronDown,
  Compass,
  Globe,
  Handshake,
  Lock,
  MapPin,
  Menu,
  QrCode,
  Rocket,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { DsfLogo } from "./DsfLogo";
import { cn } from "@/lib/utils";

type MegaMenuId = "explore" | "how" | null;

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MegaMenuId>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const exploreGroups = [
    {
      heading: lang === "ta" ? "சமூக வகைகள்" : "Community Spaces",
      items: [
        {
          href: "/communities/public",
          title: lang === "ta" ? "பொது சமூகம்" : "Public Communities",
          desc: lang === "ta" ? "அனைத்து உறுப்பினர்களுக்கும் திறந்த நெட்வொர்க்" : "Open feeds & discovery for verified members",
          badge: lang === "ta" ? "நேரடி" : "Live",
          icon: Users,
        },
        {
          href: "/communities/private",
          title: lang === "ta" ? "தனிப்பட்ட சமூகங்கள்" : "Private Communities",
          desc: lang === "ta" ? "அழைப்பு மூலம் மட்டுமே சேரும் குழுக்கள்" : "Invite-only circles with approval controls",
          badge: lang === "ta" ? "நேரடி" : "Live",
          icon: Lock,
        },
        {
          href: "/communities/collaborative",
          title: lang === "ta" ? "கூட்டு சமூகங்கள்" : "Collaborative Communities",
          desc: lang === "ta" ? "இரண்டு வணிக குழுக்களின் இணைப்பு" : "Connect two private networks for partnerships",
          badge: lang === "ta" ? "நேரடி" : "Live",
          icon: Handshake,
        },
      ],
    },
    {
      heading: lang === "ta" ? "மாவட்டம் & சுற்றுச்சூழல்" : "District & Ecosystem",
      items: [
        {
          href: "/communities/locations",
          title: lang === "ta" ? "இட அடிப்படையிலான மையங்கள்" : "Location-Based Hubs",
          desc: lang === "ta" ? "தர்மபுரி, அரூர், பென்னாகரம், பாலக்கோடு..." : "Dharmapuri, Harur, Pennagaram, Palacode & more",
          icon: MapPin,
        },
        {
          href: "/communities/categories",
          title: lang === "ta" ? "தொழில் பிரிவுகள்" : "Professional Categories",
          desc: lang === "ta" ? "துறை வாரியாக உறுப்பினர்களைக் கண்டறியவும்" : "Browse by startup, agri, tech & MSME sectors",
          icon: Rocket,
        },
        {
          href: "/members",
          title: lang === "ta" ? "உறுப்பினர் அடைவு" : "Member Directory",
          desc: lang === "ta" ? "தனியுரிமை பாதுகாப்புடன் இணைந்திடுங்கள்" : "Search profiles & send network requests",
          icon: Compass,
        },
      ],
    },
  ];

  const howItems = [
    {
      href: "/#network",
      title: lang === "ta" ? "நெட்வொர்க் கோரிக்கைகள்" : "Network Requests",
      desc: lang === "ta" ? "பாதுகாப்பான ஒப்புதல் அடிப்படையிலான இணைப்பு" : "Permission-first connection requests & approvals",
      icon: UserCheck,
    },
    {
      href: "/members/karthik-subramanian",
      title: lang === "ta" ? "சுயவிவரம் & தனியுரிமை" : "Profiles & Privacy",
      desc: lang === "ta" ? "பொது அல்லது தனிப்பட்ட கட்டுப்பாடுகள்" : "Choose exactly what stays hidden or visible",
      icon: ShieldCheck,
    },
    {
      href: "/qr/priya-narayanan",
      title: lang === "ta" ? "வணிக QR அட்டை" : "Business QR Profiles",
      desc: lang === "ta" ? "உடனடி டிஜிட்டல் வணிக அட்டை பகிர்வு" : "Interactive QR card to introduce your business",
      icon: QrCode,
    },
    {
      href: "/assistant",
      title: lang === "ta" ? "AI வணிக உதவியாளர்" : "AI Business Assistant",
      desc: lang === "ta" ? "அனுமதிக்கப்பட்ட தகவல்களில் இருந்து பதில்கள்" : "Answers questions strictly from approved profile info",
      icon: Bot,
    },
    {
      href: "/programmes",
      title: t.nav.programmes,
      desc: lang === "ta" ? "பயிற்சி & வழிகாட்டுதல் திட்டங்கள்" : "Founder sprints, workshops & incubation support",
      icon: Sparkles,
    },
    {
      href: "/mentors",
      title: t.nav.mentors,
      desc: lang === "ta" ? "துறைசார் வழிகாட்டிகள்" : "Connect with experienced advisors & mentors",
      icon: Building2,
    },
  ];

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-white/10 bg-dsf-midnight/95 text-white backdrop-blur-md"
    >
      {/* Top announcement strip */}
      <div className="border-b border-white/10 bg-dsf-navy-dark px-4 py-1.5 text-center text-[11px] font-medium text-slate-300">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-dsf-gold" />
          <span>{t.brand.newInitiative}</span>
          <span className="text-white/30">•</span>
          <Link href="/disclaimer" className="text-dsf-gold-light underline decoration-dsf-gold/50 underline-offset-2 hover:text-white">
            {t.footer.disclaimer}
          </Link>
        </span>
      </div>

      <div className="dsf-container flex h-16 items-center justify-between gap-4">
        <DsfLogo inverted />

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {/* Explore Mega Menu */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === "explore"}
              onClick={() => setOpenMenu((m) => (m === "explore" ? null : "explore"))}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition",
                openMenu === "explore"
                  ? "bg-white/10 text-white"
                  : "text-slate-200 hover:bg-white/10 hover:text-white"
              )}
            >
              {lang === "ta" ? "ஆராய்க" : "Explore"}
              <ChevronDown
                className={cn("h-4 w-4 transition-transform", openMenu === "explore" && "rotate-180")}
              />
            </button>

            {openMenu === "explore" && (
              <div className="absolute left-0 top-[calc(100%+10px)] w-[620px] rounded-2xl border border-white/15 bg-dsf-midnight p-5 shadow-2xl">
                <div className="grid grid-cols-2 gap-6">
                  {exploreGroups.map((group) => (
                    <div key={group.heading}>
                      <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-dsf-gold-light">
                        {group.heading}
                      </p>
                      <div className="space-y-1.5">
                        {group.items.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.title}
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              className="group flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-white/10"
                            >
                              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-dsf-indigo text-dsf-cyan transition group-hover:border-dsf-cyan/40">
                                <Icon className="h-4 w-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-white">{item.title}</span>
                                  {"badge" in item && item.badge && (
                                    <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="mt-0.5 text-xs leading-snug text-slate-400">
                                  {item.desc}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
                  <span className="text-slate-400">
                    {lang === "ta"
                      ? "தர்மபுரி மாவட்டம் முழுவதும் வணிகர்களை இணைக்கிறது"
                      : "Connecting founders, traders & students across Dharmapuri"}
                  </span>
                  <Link
                    href="/about"
                    onClick={() => setOpenMenu(null)}
                    className="font-semibold text-dsf-gold-light hover:underline"
                  >
                    {t.nav.about} →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* How It Works Mega Menu */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === "how"}
              onClick={() => setOpenMenu((m) => (m === "how" ? null : "how"))}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition",
                openMenu === "how"
                  ? "bg-white/10 text-white"
                  : "text-slate-200 hover:bg-white/10 hover:text-white"
              )}
            >
              {lang === "ta" ? "செயல்பாடு" : "How it works"}
              <ChevronDown
                className={cn("h-4 w-4 transition-transform", openMenu === "how" && "rotate-180")}
              />
            </button>

            {openMenu === "how" && (
              <div className="absolute left-0 top-[calc(100%+10px)] w-[540px] rounded-2xl border border-white/15 bg-dsf-midnight p-5 shadow-2xl">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-dsf-gold-light">
                  {lang === "ta" ? "முக்கிய அம்சங்கள்" : "Platform Features"}
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {howItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="group flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-white/10"
                      >
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-dsf-indigo text-dsf-gold-light transition group-hover:border-dsf-gold/40">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">{item.title}</div>
                          <p className="mt-0.5 text-xs leading-snug text-slate-400">{item.desc}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
                  <Link href="/events" onClick={() => setOpenMenu(null)} className="text-slate-300 hover:text-white">
                    {t.nav.events}
                  </Link>
                  <Link href="/resources" onClick={() => setOpenMenu(null)} className="text-slate-300 hover:text-white">
                    {t.nav.resources}
                  </Link>
                  <Link href="/funding" onClick={() => setOpenMenu(null)} className="text-slate-300 hover:text-white">
                    {t.nav.funding}
                  </Link>
                  <Link href="/dashboard" onClick={() => setOpenMenu(null)} className="font-semibold text-dsf-cyan hover:underline">
                    {lang === "ta" ? "டாஷ்போர்டு" : "Dashboard"} →
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/membership"
            className={cn(
              "rounded-xl px-3.5 py-2 text-sm font-medium transition",
              pathname === "/membership"
                ? "bg-white/10 text-dsf-gold-light"
                : "text-slate-200 hover:bg-white/10 hover:text-white"
            )}
          >
            {lang === "ta" ? "உறுப்பினர் திட்டம்" : "Membership"}
          </Link>
          <Link
            href="/#faq"
            className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
          >
            {lang === "ta" ? "கேள்விகள்" : "FAQ"}
          </Link>
          <Link
            href="/contact"
            className={cn(
              "rounded-xl px-3.5 py-2 text-sm font-medium transition",
              pathname === "/contact"
                ? "bg-white/10 text-dsf-gold-light"
                : "text-slate-200 hover:bg-white/10 hover:text-white"
            )}
          >
            {t.nav.contact}
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language between English and Tamil"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-100 transition hover:border-dsf-gold/60 hover:text-dsf-gold-light"
          >
            <Globe className="h-3.5 w-3.5 text-dsf-cyan" />
            <span>{lang === "en" ? "தமிழ்" : "EN"}</span>
          </button>

          <Link
            href="/auth/login"
            className="hidden rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white sm:inline-flex"
          >
            {lang === "ta" ? "உள்நுழைக" : "Sign in"}
          </Link>

          <Link
            href="/auth/register"
            className="hidden rounded-xl bg-gradient-to-r from-dsf-gold to-dsf-gold-light px-4 py-2 text-sm font-bold text-dsf-midnight shadow-sm transition hover:brightness-105 sm:inline-flex"
          >
            {lang === "ta" ? "இணையுங்கள்" : "Join"}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-xl border border-white/20 p-2 text-white lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-110px)] overflow-y-auto border-t border-white/10 bg-dsf-midnight px-4 pb-6 pt-3 lg:hidden">
          <details className="group border-b border-white/10 py-2" open>
            <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-sm font-semibold text-white">
              <span>{lang === "ta" ? "ஆராய்க" : "Explore"}</span>
              <ChevronDown className="h-4 w-4 text-slate-400 transition group-open:rotate-180" />
            </summary>
            <div className="mt-1 space-y-1 pl-2">
              {exploreGroups.flatMap((g) => g.items).map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/10 hover:text-white"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </details>

          <details className="group border-b border-white/10 py-2">
            <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-sm font-semibold text-white">
              <span>{lang === "ta" ? "செயல்பாடு" : "How it works"}</span>
              <ChevronDown className="h-4 w-4 text-slate-400 transition group-open:rotate-180" />
            </summary>
            <div className="mt-1 space-y-1 pl-2">
              {howItems.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/10 hover:text-white"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </details>

          <div className="mt-2 space-y-1">
            <Link href="/#membership" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10">
              {lang === "ta" ? "உறுப்பினர் திட்டம்" : "Membership"}
            </Link>
            <Link href="/#faq" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10">
              {lang === "ta" ? "கேள்விகள்" : "FAQ"}
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10">
              {t.nav.contact}
            </Link>
            <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-dsf-cyan hover:bg-white/10">
              {t.nav.dashboard}
            </Link>
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4">
            <Link href="/auth/register" onClick={() => setMobileOpen(false)} className="dsf-btn-gold w-full">
              {lang === "ta" ? "உறுப்பினராக இணையுங்கள்" : "Join as Founding Member"}
            </Link>
            <Link href="/auth/login" onClick={() => setMobileOpen(false)} className="dsf-btn-ghost-dark w-full">
              {lang === "ta" ? "உள்நுழைக" : "Sign in"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
