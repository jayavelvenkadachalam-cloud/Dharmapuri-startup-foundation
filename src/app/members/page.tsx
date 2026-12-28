"use client";

import { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  BadgeCheck,
  Check,
  Clock,
  Lock,
  MapPin,
  QrCode,
  Search,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  DEMO_MEMBERS,
  PROFESSIONAL_CATEGORIES,
  TALUK_HUBS,
  type RequestStatus,
} from "@/lib/data/communityDemo";

function MembersDirectoryContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") || "all";

  const [query, setQuery] = useState("");
  const [taluk, setTaluk] = useState("all");
  const [category, setCategory] = useState(initialCat);
  const [visibility, setVisibility] = useState("all");
  const [reqMap, setReqMap] = useState<Record<string, RequestStatus>>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_MEMBERS.filter((m) => {
      if (taluk !== "all" && m.taluk !== taluk) return false;
      if (category !== "all" && m.category !== category) return false;
      if (visibility !== "all" && m.visibility !== visibility) return false;
      if (
        q &&
        !`${m.name} ${m.role} ${m.company} ${m.taluk} ${m.skills.join(" ")}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [query, taluk, category, visibility]);

  function sendRequest(id: string) {
    setReqMap((prev) => ({ ...prev, [id]: "pending" }));
  }

  return (
    <div className="min-h-screen bg-dsf-surface">
      <section className="bg-dsf-midnight py-16 text-white">
        <div className="dsf-container max-w-3xl">
          <span className="dsf-kicker-dark">
            Member Directory • DEMO DATA
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Discover Dharmapuri professionals
          </h1>
          <p className="mt-3 text-base text-slate-300">
            Search by name, skill, taluk, or category. Private contact info always stays hidden until a member approves your request.
          </p>
        </div>
      </section>

      <section className="dsf-container py-10">
        <div className="rounded-2xl border border-dsf-border bg-white p-4 shadow-sm">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-4">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, skill, company..."
                className="dsf-input pl-10"
              />
            </div>
            <div className="md:col-span-3">
              <select value={taluk} onChange={(e) => setTaluk(e.target.value)} className="dsf-input">
                <option value="all">All Taluks</option>
                {TALUK_HUBS.map((h) => (
                  <option key={h.id} value={h.name}>{h.name}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-3">
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="dsf-input">
                <option value="all">All Categories</option>
                {PROFESSIONAL_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <select value={visibility} onChange={(e) => setVisibility(e.target.value)} className="dsf-input">
                <option value="all">Any Privacy</option>
                <option value="public">Public</option>
                <option value="private">Private</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((m) => {
            const reqStatus = reqMap[m.id] || "none";
            return (
              <div key={m.id} className="dsf-card flex flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-dsf-midnight to-dsf-indigo text-sm font-bold text-dsf-gold-light">
                      {m.initials}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h2 className="font-display text-base font-bold text-dsf-midnight">{m.name}</h2>
                        {m.verified && <BadgeCheck className="h-4 w-4 text-dsf-cyan-dark" />}
                      </div>
                      <p className="text-xs text-dsf-muted">{m.company}</p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold capitalize ${
                      m.visibility === "private"
                        ? "border-amber-200 bg-amber-50 text-amber-900"
                        : "border-emerald-200 bg-emerald-50 text-emerald-900"
                    }`}
                  >
                    {m.visibility === "private" ? <Lock className="h-2.5 w-2.5" /> : <ShieldCheck className="h-2.5 w-2.5" />}
                    {m.visibility}
                  </span>
                </div>

                <p className="mt-3 text-sm font-medium text-slate-800">{m.role}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-dsf-muted">
                  <MapPin className="h-3.5 w-3.5 text-dsf-gold-dark" /> {m.taluk}, Dharmapuri
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {m.skills.slice(0, 3).map((s) => (
                    <span key={s} className="rounded-full bg-dsf-surface px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-5">
                  <div className="flex items-center gap-2 border-t border-dsf-border pt-4">
                    {reqStatus === "pending" ? (
                      <button
                        type="button"
                        disabled
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900 border border-amber-200"
                      >
                        <Clock className="h-3.5 w-3.5" /> Request Sent
                      </button>
                    ) : reqStatus === "accepted" ? (
                      <button
                        type="button"
                        disabled
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 border border-emerald-200"
                      >
                        <Check className="h-3.5 w-3.5" /> Connected
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => sendRequest(m.id)}
                        className="dsf-btn-gold flex-1 py-2 text-xs"
                      >
                        <Send className="h-3.5 w-3.5" /> Connect
                      </button>
                    )}

                    <Link
                      href={`/members/${m.slug}`}
                      className="dsf-btn-secondary py-2 px-3 text-xs"
                    >
                      Profile
                    </Link>
                    <Link
                      href={`/qr/${m.slug}`}
                      aria-label={`Open QR card for ${m.name}`}
                      className="inline-flex items-center justify-center rounded-xl border border-dsf-border bg-white p-2 text-dsf-midnight hover:border-dsf-cyan hover:text-dsf-blue"
                    >
                      <QrCode className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dsf-border bg-white p-12 text-center text-sm text-dsf-muted">
            No demo members match your filters.
          </div>
        )}
      </section>
    </div>
  );
}

export default function MembersPage() {
  return (
    <Suspense fallback={<div className="dsf-container py-20 text-center text-sm text-dsf-muted">Loading directory...</div>}>
      <MembersDirectoryContent />
    </Suspense>
  );
}
