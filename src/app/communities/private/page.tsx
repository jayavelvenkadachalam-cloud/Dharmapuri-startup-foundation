"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, Lock, ShieldCheck, UserCheck, UserX, Users } from "lucide-react";
import {
  DEMO_COMMUNITIES,
  DEMO_JOIN_REQUESTS,
  type DemoJoinRequest,
} from "@/lib/data/communityDemo";

export default function PrivateCommunitiesPage() {
  const privateCommunities = DEMO_COMMUNITIES.filter((c) => c.type === "private");
  const [requests, setRequests] = useState<DemoJoinRequest[]>(DEMO_JOIN_REQUESTS);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  function updateStatus(id: string, status: "approved" | "rejected") {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  }

  function copyLink(code: string) {
    const url = `${typeof window !== "undefined" ? window.location.origin : ""}/communities/private?invite=${code}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1800);
  }

  return (
    <div className="min-h-screen bg-dsf-surface">
      <section className="bg-dsf-midnight py-16 text-white">
        <div className="dsf-container max-w-3xl">
          <span className="dsf-kicker-dark">
            <Lock className="h-3.5 w-3.5 text-dsf-gold" />
            Private Communities • DEMO MODE
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Invite-only circles with approval controls
          </h1>
          <p className="mt-3 text-base text-slate-300">
            Generate shareable invitation links and approve or reject join requests before granting access.
          </p>
        </div>
      </section>

      <section className="dsf-container grid gap-8 py-12 lg:grid-cols-12">
        {/* Private rooms */}
        <div className="space-y-4 lg:col-span-7">
          <h2 className="font-display text-xl font-bold text-dsf-midnight">
            Your Private Circles (Demo)
          </h2>
          {privateCommunities.map((c) => (
            <div key={c.id} className="dsf-card p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
                  <Lock className="h-3 w-3" /> Invite-Only
                </span>
                <span className="text-xs text-dsf-muted">
                  Owner: {c.ownerName}
                </span>
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-dsf-midnight">{c.name}</h3>
              <p className="mt-1.5 text-sm text-dsf-muted">{c.description}</p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-dsf-border pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                  <Users className="h-3.5 w-3.5 text-dsf-cyan-dark" />
                  {c.membersCount} members • Code:{" "}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 font-semibold">{c.inviteCode}</code>
                </span>
                <button
                  type="button"
                  onClick={() => copyLink(c.inviteCode)}
                  className="dsf-btn-secondary py-2 px-3.5 text-xs"
                >
                  {copiedCode === c.inviteCode ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied Invite Link
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy Invite Link
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}

          <Link href="/communities" className="inline-block text-sm font-semibold text-dsf-blue hover:underline">
            + Create a new private community →
          </Link>
        </div>

        {/* Approval queue */}
        <div className="space-y-4 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-dsf-midnight">
              Join Request Approvals
            </h2>
            <span className="dsf-badge-demo">DEMO QUEUE</span>
          </div>

          {requests.map((req) => (
            <div key={req.id} className="rounded-2xl border border-dsf-border bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-display text-base font-bold text-dsf-midnight">
                    {req.memberName}
                  </div>
                  <div className="text-xs text-dsf-muted">
                    {req.role} • {req.taluk}
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                    req.status === "approved"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : req.status === "rejected"
                      ? "bg-rose-50 text-rose-800 border border-rose-200"
                      : "bg-amber-50 text-amber-800 border border-amber-200"
                  }`}
                >
                  {req.status}
                </span>
              </div>

              <div className="mt-2 text-xs font-medium text-dsf-cyan-dark">
                For: {req.communityName}
              </div>
              <p className="mt-2 rounded-xl bg-dsf-surface p-3 text-xs leading-relaxed text-slate-600">
                &ldquo;{req.note}&rdquo;
              </p>

              {req.status === "pending" && (
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => updateStatus(req.id, "approved")}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                  >
                    <UserCheck className="h-3.5 w-3.5" /> Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => updateStatus(req.id, "rejected")}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
                  >
                    <UserX className="h-3.5 w-3.5" /> Reject
                  </button>
                </div>
              )}
            </div>
          ))}

          <div className="flex items-start gap-2 rounded-2xl border border-cyan-100 bg-cyan-50/70 p-4 text-xs text-cyan-950">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" />
            <span>
              Approving a request lets the member view community discussions — private phone/email fields still require direct member permission.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
