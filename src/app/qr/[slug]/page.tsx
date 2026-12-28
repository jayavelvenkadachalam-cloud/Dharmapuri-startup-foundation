"use client";

import { use, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bot, Check, Copy, Printer, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { DEMO_MEMBERS } from "@/lib/data/communityDemo";
import { FlipQrCard } from "@/components/home/FlipQrCard";

export default function QrProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { lang } = useLanguage();
  const member = DEMO_MEMBERS.find((m) => m.slug === slug) || DEMO_MEMBERS[1];
  const [copied, setCopied] = useState(false);

  function copyUrl() {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="min-h-screen bg-dsf-midnight py-14 text-white">
      <div className="dsf-container max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/members"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Directory
          </Link>
          <span className="dsf-badge-demo">DEMO QR CARD</span>
        </div>

        <div className="mt-10 text-center">
          <span className="dsf-kicker-dark">Business QR Profile</span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
            {member.name}
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            {member.role} • {member.taluk}, Dharmapuri
          </p>
        </div>

        <div className="mt-10">
          <FlipQrCard
            lang={lang}
            name={member.name}
            role={member.role}
            location={`${member.taluk}, Dharmapuri`}
            slug={member.slug}
            badgeText="Digital Business QR (Sample)"
          />
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={copyUrl} className="dsf-btn-gold text-xs">
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Profile Link Copied" : "Copy QR Profile Link"}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="dsf-btn-ghost-dark text-xs"
          >
            <Printer className="h-4 w-4" /> Print Card
          </button>
          <Link href={`/assistant?member=${member.slug}`} className="dsf-btn-ghost-dark text-xs">
            <Bot className="h-4 w-4" /> Ask AI Assistant
          </Link>
        </div>

        <div className="mx-auto mt-10 flex max-w-xl items-start gap-2.5 rounded-2xl border border-white/15 bg-white/5 p-4 text-xs text-slate-300">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <span>
            Privacy Notice: Scanning this QR profile reveals only approved public information and the AI Business Assistant. Personal phone numbers and emails are never displayed without mutual connection approval.
          </span>
        </div>
      </div>
    </div>
  );
}
