"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  Handshake,
  Lock,
  MapPin,
  Plus,
  Search,
  Users,
  X,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import {
  DEMO_COMMUNITIES,
  TALUK_HUBS,
  PROFESSIONAL_CATEGORIES,
  type CommunityType,
  type DemoCommunity,
} from "@/lib/data/communityDemo";

export default function CommunitiesPage() {
  const { lang } = useLanguage();
  const [communities, setCommunities] = useState<DemoCommunity[]>(DEMO_COMMUNITIES);
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | CommunityType>("all");
  const [talukFilter, setTalukFilter] = useState("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  // Create form state
  const [newName, setNewName] = useState("");
  const [newTaluk, setNewTaluk] = useState("Dharmapuri Town");
  const [newCat, setNewCat] = useState("Startup Founders");
  const [newDesc, setNewDesc] = useState("");
  const [newType, setNewType] = useState<CommunityType>("private");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return communities.filter((c) => {
      if (typeFilter !== "all" && c.type !== typeFilter) return false;
      if (talukFilter !== "all" && c.taluk !== talukFilter) return false;
      if (
        q &&
        !`${c.name} ${c.nameTa} ${c.description} ${c.taluk} ${c.category}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [communities, query, typeFilter, talukFilter]);

  function copyInvite(code: string, id: string) {
    const url = `${typeof window !== "undefined" ? window.location.origin : ""}/communities/private?invite=${code}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  }

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim() || !newDesc.trim()) return;
    const slug = newName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const created: DemoCommunity = {
      id: `c-local-${Date.now()}`,
      slug,
      name: newName.trim(),
      nameTa: newName.trim(),
      type: newType,
      taluk: newTaluk,
      category: newCat,
      membersCount: 1,
      description: newDesc.trim(),
      descriptionTa: newDesc.trim(),
      ownerName: "You (Demo Mode)",
      inviteCode: `DPI-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      requiresApproval: newType !== "public",
    };
    setCommunities((prev) => [created, ...prev]);
    setNewName("");
    setNewDesc("");
    setShowCreate(false);
  }

  return (
    <div className="bg-dsf-surface min-h-screen">
      {/* Header */}
      <section className="bg-dsf-midnight py-16 text-white">
        <div className="dsf-container">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="dsf-kicker-dark">
                {lang === "ta" ? "சமூகங்களை ஆராய்க" : "Explore Communities"} • DEMO MODE
              </span>
              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                {lang === "ta"
                  ? "தர்மபுரி வணிக சமூகங்கள்"
                  : "Discover communities across Dharmapuri"}
              </h1>
              <p className="mt-3 text-base text-slate-300">
                {lang === "ta"
                  ? "பொது, தனிப்பட்ட மற்றும் கூட்டு சமூகங்களை இடம் மற்றும் தொழில் வாரியாகத் தேடுங்கள்."
                  : "Browse open networks, invite-only circles, and cross-community collaborations. Sample entries are clearly labelled DEMO DATA."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCreate(true)}
              className="dsf-btn-gold w-fit"
            >
              <Plus className="h-4 w-4" />
              {lang === "ta" ? "புதிய சமூகத்தை உருவாக்க" : "Create Community"}
            </button>
          </div>

          {/* Quick sub-links */}
          <div className="mt-8 flex flex-wrap gap-2">
            <Link href="/communities/public" className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/15">
              Public Feed
            </Link>
            <Link href="/communities/private" className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/15">
              Private & Approvals
            </Link>
            <Link href="/communities/collaborative" className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/15">
              Collaborative Hubs
            </Link>
            <Link href="/communities/locations" className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/15">
              Location Hubs
            </Link>
            <Link href="/communities/categories" className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/15">
              Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="dsf-container py-10">
        <div className="rounded-2xl border border-dsf-border bg-white p-4 shadow-sm">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === "ta" ? "சமூகம், இடம், துறை தேடு..." : "Search communities, taluk, or sector..."}
                className="dsf-input pl-10"
              />
            </div>
            <div className="md:col-span-3">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as "all" | CommunityType)}
                className="dsf-input"
              >
                <option value="all">All Community Types</option>
                <option value="public">Public Communities</option>
                <option value="private">Private (Invite-Only)</option>
                <option value="collaborative">Collaborative</option>
              </select>
            </div>
            <div className="md:col-span-4">
              <select
                value={talukFilter}
                onChange={(e) => setTalukFilter(e.target.value)}
                className="dsf-input"
              >
                <option value="all">All Dharmapuri Locations</option>
                {TALUK_HUBS.map((h) => (
                  <option key={h.id} value={h.name}>
                    {h.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => {
            const Icon = c.type === "private" ? Lock : c.type === "collaborative" ? Handshake : Users;
            const badgeCls =
              c.type === "private"
                ? "bg-amber-50 text-amber-900 border-amber-200"
                : c.type === "collaborative"
                ? "bg-emerald-50 text-emerald-900 border-emerald-200"
                : "bg-cyan-50 text-cyan-900 border-cyan-200";
            return (
              <div key={c.id} className="dsf-card flex flex-col p-6">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-dsf-midnight text-dsf-gold-light">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${badgeCls}`}>
                    {c.type}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-dsf-midnight">
                  {lang === "ta" ? c.nameTa : c.name}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-dsf-muted">
                  {lang === "ta" ? c.descriptionTa : c.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-dsf-gold-dark" />
                    {c.taluk}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-dsf-cyan-dark" />
                    {c.membersCount} demo members
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-dsf-border pt-4">
                  <button
                    type="button"
                    onClick={() => copyInvite(c.inviteCode, c.id)}
                    className="dsf-btn-secondary flex-1 py-2 text-xs"
                  >
                    {copiedId === c.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        Link Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Invite
                      </>
                    )}
                  </button>
                  <Link
                    href={
                      c.type === "public"
                        ? "/communities/public"
                        : c.type === "collaborative"
                        ? "/communities/collaborative"
                        : "/communities/private"
                    }
                    className="dsf-btn-primary py-2 px-3.5 text-xs"
                  >
                    Open
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mt-12 rounded-2xl border border-dsf-border bg-white p-12 text-center text-sm text-dsf-muted">
            No communities match your current search or filter.
          </div>
        )}
      </section>

      {/* Create Community Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-dsf-border bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-dsf-border pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-dsf-midnight">
                  Create a Community
                </h2>
                <p className="text-xs text-dsf-muted">Demo Mode: saved in browser state until Phase 6 DB sync.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="mt-5 space-y-4">
              <div>
                <label className="dsf-label">Community Name *</label>
                <input
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Harur Mango Exporters Circle"
                  className="dsf-input"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="dsf-label">Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as CommunityType)}
                    className="dsf-input"
                  >
                    <option value="private">Private (Invite-Only)</option>
                    <option value="public">Public</option>
                    <option value="collaborative">Collaborative</option>
                  </select>
                </div>
                <div>
                  <label className="dsf-label">Location Hub</label>
                  <select
                    value={newTaluk}
                    onChange={(e) => setNewTaluk(e.target.value)}
                    className="dsf-input"
                  >
                    {TALUK_HUBS.map((h) => (
                      <option key={h.id} value={h.name}>
                        {h.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="dsf-label">Category</label>
                <select
                  value={newCat}
                  onChange={(e) => setNewCat(e.target.value)}
                  className="dsf-input"
                >
                  {PROFESSIONAL_CATEGORIES.map((cat) => (
                    <option key={cat.slug} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="dsf-label">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Who should join and what will members discuss?"
                  className="dsf-input"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowCreate(false)} className="dsf-btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="dsf-btn-gold">
                  Create Community
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
