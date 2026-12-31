"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Language } from "@/lib/types";
import type { Dictionary } from "@/lib/i18n/en";

export interface NavLinkItem {
  href: string;
  label: string;
}

interface AccordionSection {
  id: string;
  title: string;
  items: NavLinkItem[];
}

function MobileAccordion({
  section,
  isOpen,
  onToggle,
  pathname,
  onNavigate,
}: {
  section: AccordionSection;
  isOpen: boolean;
  onToggle: () => void;
  pathname: string;
  onNavigate: () => void;
}) {
  const panelId = `mobile-accordion-${section.id}`;
  const hasActiveChild = section.items.some((item) => item.href === pathname);

  return (
    <div className="border-t border-dsc-border/70">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className={cn(
          "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition-colors",
          hasActiveChild && !isOpen
            ? "text-dsc-forest bg-dsc-sage/50"
            : isOpen
            ? "text-dsc-forest"
            : "text-dsc-ink hover:bg-dsc-cream hover:text-dsc-forest"
        )}
      >
        <span>{section.title}</span>
        <span
          className={cn(
            "flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors",
            isOpen
              ? "border-dsc-forest/30 bg-dsc-sage text-dsc-forest"
              : "border-dsc-border bg-dsc-cream/70 text-dsc-muted"
          )}
          aria-hidden="true"
        >
          {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
        </span>
      </button>

      {/* Smooth 240ms height/opacity transition using CSS grid rows */}
      <div
        id={panelId}
        role="region"
        aria-label={section.title}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-[240ms] ease-out motion-reduce:transition-none",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="mb-2 ml-3 space-y-1 border-l-2 border-dsc-sage pl-3 pt-0.5">
            {section.items.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={isOpen ? undefined : -1}
                  aria-current={active ? "page" : undefined}
                  onClick={onNavigate}
                  className={cn(
                    "block rounded-lg px-3 py-2 text-sm transition-colors",
                    active
                      ? "bg-dsc-sage font-semibold text-dsc-forest"
                      : "text-dsc-ink/85 hover:bg-dsc-cream hover:text-dsc-forest"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function MobileMenu({
  open,
  primaryLinks,
  pathname,
  lang,
  t,
  onClose,
}: {
  open: boolean;
  primaryLinks: NavLinkItem[];
  pathname: string;
  lang: Language;
  t: Dictionary;
  onClose: () => void;
}) {
  const isTa = lang === "ta";

  const sections: AccordionSection[] = [
    {
      id: "explore",
      title: isTa ? "ஆராய்க" : "Explore",
      items: [
        { href: "/women-entrepreneurs", label: t.nav.women },
        { href: "/inclusive-innovation", label: t.nav.inclusive },
        { href: "/community", label: t.nav.community },
        { href: "/resources", label: t.nav.resources },
        { href: "/news", label: t.nav.news },
        { href: "/faqs", label: t.nav.faqs },
        { href: "/contact", label: t.nav.contact },
      ],
    },
    {
      id: "join-apply",
      title: isTa ? "இணைய / விண்ணப்பிக்க" : "Join / Apply",
      items: [
        { href: "/join", label: isTa ? "சமூகத்தில் இணையுங்கள்" : "Join the Community" },
        { href: "/apply", label: t.nav.apply },
      ],
    },
    {
      id: "account",
      title: isTa ? "கணக்கு" : "Account",
      items: [
        { href: "/auth/login", label: t.nav.login },
        { href: "/dashboard", label: t.nav.dashboard },
        { href: "/admin", label: t.nav.admin },
      ],
    },
  ];

  // Auto-expand the section containing the current active route
  const activeSectionId =
    sections.find((s) => s.items.some((item) => item.href === pathname))?.id ?? null;

  const [openSectionId, setOpenSectionId] = useState<string | null>(activeSectionId);

  useEffect(() => {
    if (open) {
      setOpenSectionId(activeSectionId);
    }
  }, [open, activeSectionId]);

  if (!open) return null;

  return (
    <nav
      aria-label="Mobile navigation"
      className="max-h-[calc(100dvh-5.75rem)] overflow-y-auto overscroll-contain border-t border-dsc-border bg-white px-4 pb-6 pt-3 shadow-lift lg:hidden"
    >
      <div className="space-y-0.5">
        {primaryLinks.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={onClose}
              className={cn(
                "block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-dsc-sage font-semibold text-dsc-forest"
                  : "text-dsc-ink hover:bg-dsc-cream hover:text-dsc-forest"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="mt-2">
        {sections.map((section) => (
          <MobileAccordion
            key={section.id}
            section={section}
            isOpen={openSectionId === section.id}
            onToggle={() =>
              setOpenSectionId((prev) => (prev === section.id ? null : section.id))
            }
            pathname={pathname}
            onNavigate={onClose}
          />
        ))}
      </div>
    </nav>
  );
}
