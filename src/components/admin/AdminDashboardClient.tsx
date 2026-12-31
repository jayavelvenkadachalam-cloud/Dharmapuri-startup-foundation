"use client";

import { useState } from "react";
import {
  BarChart3,
  BookOpen,
  Calendar,
  Download,
  FileText,
  Handshake,
  LayoutDashboard,
  MessageSquareQuote,
  Newspaper,
  Rocket,
  Settings,
  ShieldAlert,
  Users,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { DashboardSidebar, DataTable } from "@/components/ui/dashboard-ui";
import { Badge, Card } from "@/components/ui/primitives";
import { CLUB_DEMO_EVENTS, CLUB_DEMO_MENTORS, OFFICIAL_RESOURCES } from "@/lib/data/club-demo";

type TabId =
  | "overview"
  | "users"
  | "applications"
  | "mentors"
  | "events"
  | "resources"
  | "news"
  | "testimonials"
  | "partners"
  | "reports"
  | "analytics"
  | "settings";

export default function AdminDashboardClient({
  configured,
  isAdmin,
}: {
  configured: boolean;
  isAdmin: boolean;
}) {
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  const [tab, setTab] = useState<TabId>("overview");

  const items = [
    { id: "overview", label: isTa ? "கண்ணோட்டம்" : "Overview", icon: LayoutDashboard },
    { id: "users", label: isTa ? "பயனர்கள்" : "Users", icon: Users },
    { id: "applications", label: isTa ? "விண்ணப்பங்கள்" : "Startup Applications", icon: Rocket },
    { id: "mentors", label: isTa ? "வழிகாட்டிகள்" : "Mentors", icon: FileText },
    { id: "events", label: isTa ? "நிகழ்வுகள்" : "Events", icon: Calendar },
    { id: "resources", label: isTa ? "வளங்கள்" : "Resources", icon: BookOpen },
    { id: "news", label: isTa ? "செய்திகள்" : "News", icon: Newspaper },
    { id: "testimonials", label: isTa ? "கருத்துகள்" : "Testimonials", icon: MessageSquareQuote },
    { id: "partners", label: isTa ? "பங்குதாரர்கள்" : "Partners", icon: Handshake },
    { id: "reports", label: isTa ? "சமூக அறிக்கைகள்" : "Community Reports", icon: ShieldAlert },
    { id: "analytics", label: isTa ? "பகுப்பாய்வு" : "Analytics", icon: BarChart3 },
    { id: "settings", label: isTa ? "அமைப்புகள்" : "Settings", icon: Settings },
  ];

  const demoStats = [
    { label: "Users (Demo)", value: "0 (Live Pending)" },
    { label: "Applications (Demo)", value: "0 (Live Pending)" },
    { label: "Sample Events", value: String(CLUB_DEMO_EVENTS.length) },
    { label: "Official Resources", value: String(OFFICIAL_RESOURCES.length) },
  ];

  return (
    <div className="bg-dsc-cream min-h-[85vh] py-10">
      <div className="dsc-container">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-3xl font-extrabold text-dsc-forest">
                {isTa ? "நிர்வாக டாஷ்போர்டு" : "Admin Dashboard"}
              </h1>
              <Badge tone="orange">DEMO DATA</Badge>
            </div>
            <p className="mt-1 text-sm text-dsc-muted">
              {configured && isAdmin
                ? "Connected to live Supabase administrator session."
                : "Demo statistics shown until connected to a live PostgreSQL/Supabase backend with admin credentials."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => alert("Report export available once live database is connected.")}
            className="dsc-btn-secondary"
          >
            <Download className="h-4 w-4" aria-hidden="true" /> Export Report
          </button>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <DashboardSidebar
              items={items}
              activeId={tab}
              onSelect={(id) => setTab(id as TabId)}
            />
          </aside>

          <section className="lg:col-span-9 space-y-6">
            {tab === "overview" && (
              <>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {demoStats.map((s) => (
                    <Card key={s.label} className="p-5">
                      <div className="text-xs font-semibold uppercase tracking-wider text-dsc-muted">{s.label}</div>
                      <div className="mt-2 font-display text-2xl font-extrabold text-dsc-forest">{s.value}</div>
                    </Card>
                  ))}
                </div>
                <Card>
                  <h2 className="font-display text-lg font-bold text-dsc-forest">Recent Demo Events</h2>
                  <div className="mt-4">
                    <DataTable
                      headers={["Title", "Category", "Date", "Status"]}
                      rows={CLUB_DEMO_EVENTS.map((ev) => [
                        ev.titleEn,
                        ev.category,
                        ev.date,
                        <Badge key={ev.id} tone="orange">SAMPLE</Badge>,
                      ])}
                    />
                  </div>
                </Card>
              </>
            )}

            {tab === "mentors" && (
              <Card>
                <h2 className="font-display text-lg font-bold text-dsc-forest">Mentors (Sample Placeholders)</h2>
                <div className="mt-4">
                  <DataTable
                    headers={["Name", "Industry", "Location", "Status"]}
                    rows={CLUB_DEMO_MENTORS.map((m) => [
                      m.name,
                      m.industry,
                      m.location,
                      <Badge key={m.id} tone="orange">DEMO</Badge>,
                    ])}
                  />
                </div>
              </Card>
            )}

            {tab === "events" && (
              <Card>
                <h2 className="font-display text-lg font-bold text-dsc-forest">Manage Events (Sample)</h2>
                <div className="mt-4">
                  <DataTable
                    headers={["Event", "Category", "Seats", "Status"]}
                    rows={CLUB_DEMO_EVENTS.map((ev) => [
                      ev.titleEn,
                      ev.category,
                      ev.seats,
                      <Badge key={ev.id} tone="sage">Coming Soon</Badge>,
                    ])}
                  />
                </div>
              </Card>
            )}

            {tab === "resources" && (
              <Card>
                <h2 className="font-display text-lg font-bold text-dsc-forest">Resources &amp; Official Schemes</h2>
                <div className="mt-4">
                  <DataTable
                    headers={["Resource", "Category", "Updated"]}
                    rows={OFFICIAL_RESOURCES.map((r) => [r.titleEn, r.category, r.lastUpdated])}
                  />
                </div>
              </Card>
            )}

            {["users", "applications", "news", "testimonials", "partners", "reports", "analytics", "settings"].includes(tab) && (
              <Card className="p-8">
                <Badge tone="orange">DEMO VIEW</Badge>
                <h2 className="mt-3 font-display text-xl font-bold text-dsc-forest capitalize">{tab}</h2>
                <p className="mt-2 text-sm text-dsc-muted">
                  Ready for live PostgreSQL/Supabase integration. Tables and Row Level Security policies are defined in{" "}
                  <code className="rounded bg-dsc-cream px-1.5 py-0.5 text-xs">supabase/schema.sql</code>. No fabricated records are displayed here.
                </p>
              </Card>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
