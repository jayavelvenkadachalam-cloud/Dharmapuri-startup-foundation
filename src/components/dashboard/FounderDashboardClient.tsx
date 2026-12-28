"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  Bookmark,
  Calendar,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Rocket,
  Settings,
  User,
  Users,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/lib/types";

type Section =
  | "overview"
  | "profile"
  | "startups"
  | "applications"
  | "mentorship"
  | "events"
  | "saved"
  | "notifications"
  | "settings";

export function FounderDashboardClient({
  configured,
  profile,
  stats,
  startups,
  applications,
  mentorshipRequests,
  eventRegs,
  savedResources,
  notifications,
}: {
  configured: boolean;
  profile: Profile | null;
  stats: { startups: number; applications: number; events: number; saved: number; unread: number };
  startups: Record<string, unknown>[];
  applications: Record<string, unknown>[];
  mentorshipRequests: Record<string, unknown>[];
  eventRegs: Record<string, unknown>[];
  savedResources: Record<string, unknown>[];
  notifications: Record<string, unknown>[];
}) {
  const { lang, t } = useLanguage();
  const router = useRouter();
  const [section, setSection] = useState<Section>("overview");

  const tabs: { id: Section; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "overview", label: t.dashboard.overview, icon: LayoutDashboard },
    { id: "profile", label: t.dashboard.profile, icon: User },
    { id: "startups", label: t.dashboard.startups, icon: Rocket },
    { id: "applications", label: t.dashboard.applications, icon: ClipboardList },
    { id: "mentorship", label: t.dashboard.mentorship, icon: Users },
    { id: "events", label: t.dashboard.events, icon: Calendar },
    { id: "saved", label: t.dashboard.savedResources, icon: Bookmark },
    { id: "notifications", label: t.dashboard.notifications, icon: Bell },
    { id: "settings", label: t.dashboard.settings, icon: Settings },
  ];

  async function handleLogout() {
    const supabase = createClient();
    if (supabase) await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <div className="bg-dsf-surface min-h-[80vh] py-10">
      <div className="dsf-container">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-dsf-navy">{t.dashboard.title}</h1>
            <p className="mt-1 text-sm text-dsf-muted">{t.dashboard.subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/submit-startup" className="dsf-btn-primary">{t.nav.submitStartup}</Link>
            {configured && (
              <button onClick={handleLogout} className="dsf-btn-secondary">
                <LogOut className="h-4 w-4" /> {t.nav.logout}
              </button>
            )}
          </div>
        </div>

        {!configured && (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
            {t.auth.supabaseWarning}
          </div>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav className="rounded-2xl border border-dsf-border bg-white p-2 shadow-card space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSection(tab.id)}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      section === tab.id ? "bg-dsf-navy text-white" : "text-dsf-navy hover:bg-slate-100"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          <main className="lg:col-span-9 space-y-6">
            {section === "overview" && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: t.dashboard.startups, val: stats.startups },
                  { label: t.dashboard.applications, val: stats.applications },
                  { label: t.dashboard.events, val: stats.events },
                  { label: t.dashboard.savedResources, val: stats.saved },
                ].map((card) => (
                  <div key={card.label} className="dsf-card p-5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-dsf-muted">{card.label}</div>
                    <div className="mt-2 font-display text-3xl font-extrabold text-dsf-navy">{card.val}</div>
                  </div>
                ))}
              </div>
            )}

            {section === "profile" && (
              <div className="dsf-card p-6 space-y-3 text-sm">
                <h2 className="font-display text-xl font-bold text-dsf-navy">{t.dashboard.profile}</h2>
                <div><strong>{t.auth.fullName}:</strong> {profile?.full_name || t.brand.placeholderTag}</div>
                <div><strong>{t.auth.email}:</strong> {profile?.email || t.brand.placeholderTag}</div>
                <div><strong>{lang === "ta" ? "பொறுப்பு:" : "Role:"}</strong> {profile?.role || "founder"}</div>
              </div>
            )}

            {section === "startups" && (
              <div className="dsf-card p-6">
                <h2 className="font-display text-xl font-bold text-dsf-navy">{t.dashboard.startups}</h2>
                {startups.length === 0 ? (
                  <p className="mt-3 text-sm text-dsf-muted">{t.dashboard.emptyState}</p>
                ) : (
                  <div className="mt-4 space-y-3">
                    {startups.map((s) => (
                      <div key={String(s.id)} className="flex items-center justify-between rounded-xl border border-dsf-border p-4">
                        <span className="font-semibold text-dsf-navy">{String(lang === "ta" ? s.name_ta || s.name_en : s.name_en)}</span>
                        <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-semibold">{String(s.status)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {section === "applications" && (
              <div className="dsf-card p-6">
                <h2 className="font-display text-xl font-bold text-dsf-navy">{t.dashboard.applications}</h2>
                {applications.length === 0 ? <p className="mt-3 text-sm text-dsf-muted">{t.dashboard.emptyState}</p> : (
                  <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-50 p-3 text-xs">{JSON.stringify(applications, null, 2)}</pre>
                )}
              </div>
            )}

            {section === "mentorship" && (
              <div className="dsf-card p-6">
                <h2 className="font-display text-xl font-bold text-dsf-navy">{t.dashboard.mentorship}</h2>
                {mentorshipRequests.length === 0 ? <p className="mt-3 text-sm text-dsf-muted">{t.dashboard.emptyState}</p> : (
                  <div className="mt-4 space-y-3">
                    {mentorshipRequests.map((m) => (
                      <div key={String(m.id)} className="rounded-xl border border-dsf-border p-4 text-sm">
                        <div className="font-semibold">{String(m.topic)}</div>
                        <div className="text-xs text-dsf-muted">{String(m.status)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {section === "events" && (
              <div className="dsf-card p-6">
                <h2 className="font-display text-xl font-bold text-dsf-navy">{t.dashboard.events}</h2>
                {eventRegs.length === 0 ? <p className="mt-3 text-sm text-dsf-muted">{t.dashboard.emptyState}</p> : (
                  <div className="mt-4 space-y-3">
                    {eventRegs.map((ev) => (
                      <div key={String(ev.id)} className="rounded-xl border border-dsf-border p-4 text-sm">
                        <div className="font-semibold">{String(ev.full_name)}</div>
                        <div className="text-xs text-dsf-muted">{String(ev.status)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {section === "saved" && (
              <div className="dsf-card p-6">
                <h2 className="font-display text-xl font-bold text-dsf-navy">{t.dashboard.savedResources}</h2>
                {savedResources.length === 0 ? <p className="mt-3 text-sm text-dsf-muted">{t.dashboard.emptyState}</p> : null}
              </div>
            )}

            {section === "notifications" && (
              <div className="dsf-card p-6">
                <h2 className="font-display text-xl font-bold text-dsf-navy">{t.dashboard.notifications}</h2>
                {notifications.length === 0 ? <p className="mt-3 text-sm text-dsf-muted">{t.dashboard.emptyState}</p> : null}
              </div>
            )}

            {section === "settings" && (
              <div className="dsf-card p-6 space-y-3">
                <h2 className="font-display text-xl font-bold text-dsf-navy">{t.dashboard.settings}</h2>
                <p className="text-sm text-dsf-muted">
                  {lang === "ta"
                    ? "உங்கள் கடவுச்சொல் மற்றும் மொழி அமைப்புகளை இங்கே நிர்வகிக்கலாம். நிர்வாகப் பொறுப்புகளைப் பயனர்களால் மாற்ற முடியாது."
                    : "Manage password resets and preferred language. Users cannot modify their own administrator roles."}
                </p>
                <Link href="/auth/forgot-password" className="dsf-btn-secondary">{t.auth.forgotTitle}</Link>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
