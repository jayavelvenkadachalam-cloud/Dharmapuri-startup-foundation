"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { DsfLogo } from "./DsfLogo";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const primaryLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/programs", label: t.nav.programs },
    { href: "/incubation", label: t.nav.incubation },
    { href: "/mentorship", label: t.nav.mentorship },
    { href: "/events", label: t.nav.events },
  ];

  const moreLinks = [
    { href: "/women-entrepreneurs", label: t.nav.women },
    { href: "/inclusive-innovation", label: t.nav.inclusive },
    { href: "/community", label: t.nav.community },
    { href: "/resources", label: t.nav.resources },
    { href: "/news", label: t.nav.news },
    { href: "/apply", label: t.nav.apply },
    { href: "/faqs", label: t.nav.faqs },
    { href: "/contact", label: t.nav.contact },
    { href: "/dashboard", label: t.nav.dashboard },
    { href: "/admin", label: t.nav.admin },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-dsc-border/90 bg-dsc-cream/95 backdrop-blur-md">
      <div className="bg-dsc-forest px-3 py-1.5 text-center text-[10px] leading-snug font-medium text-emerald-50 sm:px-4 sm:text-[11px]">
        {t.brand.newInitiative}
      </div>

      <div className="dsc-container flex h-14 items-center justify-between gap-2 sm:h-16 sm:gap-3">
        <div className="min-w-0 shrink">
          <DsfLogo />
        </div>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary navigation">
          {primaryLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition",
                pathname === item.href
                  ? "bg-dsc-sage text-dsc-forest font-semibold"
                  : "text-dsc-ink/85 hover:bg-dsc-sage/60 hover:text-dsc-forest"
              )}
            >
              {item.label}
            </Link>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-dsc-ink/85 transition hover:bg-dsc-sage/60 hover:text-dsc-forest"
            >
              {t.nav.more}
              <ChevronDown className={cn("h-4 w-4 transition-transform", moreOpen && "rotate-180")} />
            </button>
            {moreOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full w-60 rounded-2xl border border-dsc-border bg-white p-2 shadow-lift"
              >
                {moreLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setMoreOpen(false)}
                    className={cn(
                      "block rounded-xl px-3.5 py-2 text-sm font-medium transition",
                      pathname === item.href
                        ? "bg-dsc-sage text-dsc-forest font-semibold"
                        : "text-dsc-ink/85 hover:bg-dsc-cream hover:text-dsc-forest"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === "en" ? "Switch language to Tamil" : "Switch language to English"}
            className="inline-flex h-9 items-center gap-1 rounded-xl border border-dsc-border bg-white px-2.5 text-[11px] font-semibold text-dsc-forest transition hover:border-dsc-forest/40 sm:gap-1.5 sm:px-3 sm:text-xs"
          >
            <Globe className="h-3.5 w-3.5 shrink-0 text-dsc-orange" aria-hidden="true" />
            <span className="whitespace-nowrap">{lang === "en" ? "தமிழ்" : "EN"}</span>
          </button>

          <Link
            href="/auth/login"
            className="hidden h-9 items-center rounded-xl px-3 text-sm font-semibold text-dsc-forest hover:bg-dsc-sage/60 sm:inline-flex"
          >
            {t.nav.login}
          </Link>
          <Link
            href="/join"
            className="hidden h-9 items-center rounded-xl bg-dsc-orange px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#C2410C] sm:inline-flex"
          >
            {t.nav.join}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-dsc-border bg-white text-dsc-forest lg:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-dsc-border bg-white px-4 pb-6 pt-3 lg:hidden"
        >
          <div className="grid gap-1">
            {[...primaryLinks, ...moreLinks].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-xl px-3 py-2.5 text-sm font-medium",
                  pathname === item.href
                    ? "bg-dsc-sage text-dsc-forest font-semibold"
                    : "text-dsc-ink hover:bg-dsc-cream"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-dsc-border pt-4">
            <Link href="/join" onClick={() => setMobileOpen(false)} className="dsc-btn-accent w-full">
              {t.nav.join}
            </Link>
            <Link href="/auth/login" onClick={() => setMobileOpen(false)} className="dsc-btn-secondary w-full">
              {t.nav.login}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
