"use client";

import { useState, use } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Bot,
  Check,
  Clock,
  Lock,
  Mail,
  MapPin,
  Phone,
  QrCode,
  Send,
  ShieldCheck,
  Unlock,
} from "lucide-react";
import { DEMO_MEMBERS, type RequestStatus } from "@/lib/data/communityDemo";

export default function MemberProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const member = DEMO_MEMBERS.find((m) => m.slug === slug) || DEMO_MEMBERS[0];
  const [reqStatus, setReqStatus] = useState<RequestStatus>("none");

  const isConnected = reqStatus === "accepted";
  const canSeeEmail = (member.visibility === "public" && member.showEmail) || isConnected;
  const canSeePhone = (member.visibility === "public" && member.showPhone) || isConnected;

  return (
    <div className="min-h-screen bg-dsf-surface py-12">
      <div className="dsf-container max-w-4xl">
        <Link
          href="/members"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-dsf-midnight hover:text-dsf-blue"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Member Directory
        </Link>

        <div className="mt-6 overflow-hidden rounded-3xl border border-dsf-border bg-white shadow-soft">
          {/* Cover */}
          <div className="relative h-32 bg-gradient-to-r from-dsf-midnight via-dsf-indigo to-dsf-midnight sm:h-40">
            <div className="hero-grid-pattern absolute inset-0 opacity-60" />
            <span className="dsf-badge-demo absolute right-4 top-4">DEMO PROFILE</span>
          </div>

          <div className="px-6 pb-8 sm:px-10">
            <div className="-mt-10 flex flex-wrap items-end justify-between gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl border-4 border-white bg-gradient-to-br from-dsf-midnight to-dsf-indigo text-2xl font-extrabold text-dsf-gold-light shadow-md">
                {member.initials}
              </div>

              <div className="flex flex-wrap gap-2">
                {reqStatus === "none" && (
                  <button
                    type="button"
                    onClick={() => setReqStatus("pending")}
                    className="dsf-btn-gold py-2.5 text-xs"
                  >
                    <Send className="h-3.5 w-3.5" /> Send Network Request
                  </button>
                )}
                {reqStatus === "pending" && (
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
                      <Clock className="h-3.5 w-3.5" /> Pending Approval
                    </span>
                    <button
                      type="button"
                      onClick={() => setReqStatus("accepted")}
                      className="rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      Simulate Accept
                    </button>
                    <button
                      type="button"
                      onClick={() => setReqStatus("declined")}
                      className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                    >
                      Simulate Decline
                    </button>
                  </div>
                )}
                {reqStatus === "accepted" && (
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-900">
                    <Check className="h-3.5 w-3.5" /> Connected
                  </span>
                )}
                {reqStatus === "declined" && (
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-600">
                    Request Declined (Private)
                  </span>
                )}

                <Link href={`/qr/${member.slug}`} className="dsf-btn-secondary py-2.5 text-xs">
                  <QrCode className="h-3.5 w-3.5" /> QR Card
                </Link>
                <Link href={`/assistant?member=${member.slug}`} className="dsf-btn-secondary py-2.5 text-xs">
                  <Bot className="h-3.5 w-3.5" /> Ask AI
                </Link>
              </div>
            </div>

            <div className="mt-5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-extrabold text-dsf-midnight sm:text-3xl">
                  {member.name}
                </h1>
                {member.verified && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-800">
                    <BadgeCheck className="h-3.5 w-3.5" /> Sample Verified
                  </span>
                )}
                <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-slate-700">
                  {member.visibility === "private" ? <Lock className="h-3 w-3" /> : <ShieldCheck className="h-3 w-3" />}
                  {member.visibility} Profile
                </span>
              </div>

              <p className="mt-1 text-base font-medium text-slate-700">{member.role}</p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-dsf-muted">
                <MapPin className="h-4 w-4 text-dsf-gold-dark" /> {member.company} • {member.taluk}, Dharmapuri
              </p>

              <p className="mt-5 text-sm leading-relaxed text-slate-600">{member.bio}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {member.skills.map((s) => (
                  <span key={s} className="rounded-full border border-dsf-border bg-dsf-surface px-3 py-1 text-xs font-semibold text-dsf-midnight">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Privacy-Gated Contact Details */}
            <div className="mt-8 border-t border-dsf-border pt-6">
              <h2 className="font-display text-base font-bold text-dsf-midnight">
                Contact Information (Privacy Protected)
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div
                  className={`flex items-center gap-3 rounded-2xl border p-4 text-sm ${
                    canSeeEmail
                      ? "border-emerald-200 bg-emerald-50/70 text-emerald-950"
                      : "border-slate-200 bg-slate-50 text-slate-500"
                  }`}
                >
                  {canSeeEmail ? <Unlock className="h-4 w-4 text-emerald-600" /> : <Lock className="h-4 w-4 text-slate-400" />}
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wide opacity-75">
                      <Mail className="mr-1 inline h-3 w-3" /> Email
                    </div>
                    <div className="font-semibold">
                      {canSeeEmail ? member.email : "Hidden until connected"}
                    </div>
                  </div>
                </div>

                <div
                  className={`flex items-center gap-3 rounded-2xl border p-4 text-sm ${
                    canSeePhone
                      ? "border-emerald-200 bg-emerald-50/70 text-emerald-950"
                      : "border-slate-200 bg-slate-50 text-slate-500"
                  }`}
                >
                  {canSeePhone ? <Unlock className="h-4 w-4 text-emerald-600" /> : <Lock className="h-4 w-4 text-slate-400" />}
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wide opacity-75">
                      <Phone className="mr-1 inline h-3 w-3" /> Phone
                    </div>
                    <div className="font-semibold">
                      {canSeePhone ? member.phone : "Hidden until connected"}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="mt-8 border-t border-dsf-border pt-6">
              <h2 className="font-display text-base font-bold text-dsf-midnight">
                Services & Focus Areas (Public)
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {member.services.map((srv) => (
                  <li key={srv} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-dsf-cyan-dark" />
                    <span>{srv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
