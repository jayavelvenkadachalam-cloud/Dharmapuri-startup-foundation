"use client";

import { useState } from "react";
import {
  Activity,
  BookOpen,
  Calendar,
  Check,
  ClipboardList,
  Compass,
  FileText,
  Landmark,
  Languages,
  LayoutDashboard,
  Mail,
  Rocket,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { updateCmsEntry, updateEnquiryStatus, updateStartupStatus, updateUserRole } from "@/lib/actions/admin";
import type { UserRole } from "@/lib/types";

type AdminTab =
  | "overview"
  | "users"
  | "startups"
  | "programmes"
  | "applications"
  | "funding"
  | "mentors"
  | "events"
  | "resources"
  | "enquiries"
  | "opportunities"
  | "cms"
  | "audit";

export function AdminDashboardClient({
  configured,
  isAdmin,
  stats,
  users,
  startups,
  enquiries,
  cmsEntries,
  auditLogs,
}: {
  configured: boolean;
  isAdmin: boolean;
  stats: Record<string, number>;
  users: Record<string, unknown>[];
  startups: Record<string, unknown>[];
  enquiries: Record<string, unknown>[];
  cmsEntries: Record<string, unknown>[];
  auditLogs: Record<string, unknown>[];
}) {
  const { lang, t } = useLanguage();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [feedback, setFeedback] = useState<string | null>(null);

  const tabs: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "overview", label: t.admin.overview, icon: LayoutDashboard },
    { id: "users", label: t.admin.users, icon: Users },
    { id: "startups", label: t.admin.startups, icon: Rocket },
    { id: "programmes", label: t.admin.programmes, icon: ClipboardList },
    { id: "applications", label: t.admin.applications, icon: FileText },
    { id: "funding", label: t.admin.funding, icon: Landmark },
    { id: "mentors", label: t.admin.mentors, icon: ShieldCheck },
    { id: "events", label: t.admin.events, icon: Calendar },
    { id: "resources", label: t.admin.resources, icon: BookOpen },
    { id: "enquiries", label: t.admin.enquiries, icon: Mail },
    { id: "opportunities", label: t.admin.opportunities, icon: Compass },
    { id: "cms", label: t.admin.cms, icon: Languages },
    { id: "audit", label: t.admin.audit, icon: Activity },
  ];

  async function runAction(promise: Promise<{ ok: boolean; messageEn: string; messageTa: string }>) {
    const res = await promise;
    setFeedback(lang === "ta" ? res.messageTa : res.messageEn);
  }

  return (
    <div className="bg-dsf-surface min-h-[85vh] py-10">
      <div className="dsf-container">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-dsf-navy">{t.admin.title}</h1>
            <p className="mt-1 text-sm text-dsf-muted">{t.admin.subtitle}</p>
          </div>
          {!isAdmin && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
              {configured
                ? lang === "ta" ? "நிர்வாக அனுமதி தேவை" : "Admin role required for writes"
                : lang === "ta" ? "மாதிரி முன்னோட்டம் (Supabase இணைக்கப்படவில்லை)" : "Preview Mode (Connect Supabase)"}
            </span>
          )}
        </div>

        {feedback && (
          <div className="mt-4 rounded-xl border border-cyan-200 bg-cyan-50 px-4 py-2.5 text-sm text-cyan-950">
            {feedback}
          </div>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav className="rounded-2xl border border-dsf-border bg-white p-2 shadow-card space-y-1">
              {tabs.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                      tab === item.id ? "bg-dsf-navy text-white" : "text-dsf-navy hover:bg-slate-100"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          <main className="lg:col-span-9 space-y-6">
            {tab === "overview" && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {Object.entries(stats).map(([key, val]) => (
                  <div key={key} className="dsf-card p-5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-dsf-muted">{key}</div>
                    <div className="mt-2 font-display text-3xl font-extrabold text-dsf-navy">{val}</div>
                  </div>
                ))}
              </div>
            )}

            {tab === "startups" && (
              <div className="dsf-card p-6">
                <h2 className="font-display text-xl font-bold text-dsf-navy">{t.admin.startups}</h2>
                {startups.length === 0 ? (
                  <p className="mt-3 text-sm text-dsf-muted">{t.common.noResults}</p>
                ) : (
                  <div className="mt-4 space-y-3">
                    {startups.map((s) => (
                      <div key={String(s.id)} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dsf-border p-4">
                        <div>
                          <div className="font-semibold text-dsf-navy">{String(s.name_en)}</div>
                          <div className="text-xs text-dsf-muted">{String(s.status)} • {String(s.industry)}</div>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => runAction(updateStartupStatus(String(s.id), "approved"))} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700">
                            <Check className="h-3.5 w-3.5" /> {t.admin.approve}
                          </button>
                          <button onClick={() => runAction(updateStartupStatus(String(s.id), "rejected"))} className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700">
                            <X className="h-3.5 w-3.5" /> {t.admin.reject}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === "users" && (
              <div className="dsf-card p-6">
                <h2 className="font-display text-xl font-bold text-dsf-navy">{t.admin.users}</h2>
                <div className="mt-4 space-y-3">
                  {users.length === 0 ? <p className="text-sm text-dsf-muted">{t.common.noResults}</p> : users.map((u) => (
                    <div key={String(u.id)} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dsf-border p-4 text-sm">
                      <div>
                        <div className="font-semibold text-dsf-navy">{String(u.full_name || u.email)}</div>
                        <div className="text-xs text-dsf-muted">{String(u.email)}</div>
                      </div>
                      <select
                        defaultValue={String(u.role)}
                        onChange={(e) => runAction(updateUserRole(String(u.id), e.target.value as UserRole))}
                        className="rounded-lg border border-dsf-border px-2.5 py-1 text-xs"
                      >
                        <option value="user">user</option>
                        <option value="founder">founder</option>
                        <option value="mentor">mentor</option>
                        <option value="admin">admin</option>
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "enquiries" && (
              <div className="dsf-card p-6">
                <h2 className="font-display text-xl font-bold text-dsf-navy">{t.admin.enquiries}</h2>
                <div className="mt-4 space-y-3">
                  {enquiries.length === 0 ? <p className="text-sm text-dsf-muted">{t.common.noResults}</p> : enquiries.map((eq) => (
                    <div key={String(eq.id)} className="rounded-xl border border-dsf-border p-4 text-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-dsf-navy">{String(eq.subject)}</span>
                        <select
                          defaultValue={String(eq.status)}
                          onChange={(e) => runAction(updateEnquiryStatus(String(eq.id), e.target.value as "new" | "in_progress" | "resolved" | "archived"))}
                          className="rounded-lg border border-dsf-border px-2 py-1 text-xs"
                        >
                          <option value="new">new</option>
                          <option value="in_progress">in_progress</option>
                          <option value="resolved">resolved</option>
                          <option value="archived">archived</option>
                        </select>
                      </div>
                      <div className="mt-1 text-xs text-dsf-muted">{String(eq.full_name)} ({String(eq.email)}) • {String(eq.enquiry_type)}</div>
                      <p className="mt-2 text-xs text-slate-700">{String(eq.message)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "cms" && (
              <div className="dsf-card p-6">
                <h2 className="font-display text-xl font-bold text-dsf-navy">{t.admin.cms}</h2>
                <form
                  className="mt-4 space-y-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const fd = new FormData(e.currentTarget);
                    runAction(updateCmsEntry(String(fd.get("key")), String(fd.get("value_en")), String(fd.get("value_ta"))));
                  }}
                >
                  <div><label className="dsf-label">Key</label><input name="key" required placeholder="contact.email" className="dsf-input" /></div>
                  <div><label className="dsf-label">English Value</label><textarea name="value_en" required rows={2} className="dsf-input" /></div>
                  <div><label className="dsf-label">Tamil Value</label><textarea name="value_ta" required rows={2} className="dsf-input" /></div>
                  <button type="submit" className="dsf-btn-primary">{t.common.save}</button>
                </form>
                {cmsEntries.length > 0 && (
                  <div className="mt-6 space-y-2 text-xs">
                    {cmsEntries.map((c) => (
                      <div key={String(c.key)} className="rounded-lg bg-slate-50 p-3 border border-dsf-border">
                        <strong>{String(c.key)}</strong>: {String(c.value_en)} / {String(c.value_ta)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === "audit" && (
              <div className="dsf-card p-6">
                <h2 className="font-display text-xl font-bold text-dsf-navy">{t.admin.audit}</h2>
                {auditLogs.length === 0 ? <p className="mt-3 text-sm text-dsf-muted">{t.common.noResults}</p> : (
                  <div className="mt-4 space-y-2 text-xs">
                    {auditLogs.map((log) => (
                      <div key={String(log.id)} className="rounded-lg bg-slate-50 p-3 border border-dsf-border">
                        <strong>{String(log.action)}</strong> • {String(log.entity_type)} • {String(log.actor_email || "system")}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {["programmes", "applications", "funding", "mentors", "events", "resources", "opportunities"].includes(tab) && (
              <div className="dsf-card p-6">
                <h2 className="font-display text-xl font-bold text-dsf-navy capitalize">{tab}</h2>
                <p className="mt-2 text-sm text-dsf-muted">
                  {lang === "ta"
                    ? "Supabase அட்டவணைகள் மற்றும் RLS கொள்கைகள் supabase/schema.sql கோப்பில் தயார் நிலையில் உள்ளன. நேரடி தரவுத்தளத்துடன் இணைத்த பின்னர் இங்கே பதிவுகளை நிர்வகிக்கலாம்."
                    : "Backed by PostgreSQL tables and strict RLS policies in supabase/schema.sql. Connect your live Supabase project in .env.local to manage rows directly from this console or Supabase Table Editor."}
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
