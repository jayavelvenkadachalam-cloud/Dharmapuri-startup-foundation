import { createServerSupabase, requireAdmin } from "@/lib/supabase/server";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export default async function AdminPage() {
  const adminCheck = await requireAdmin();
  const supabase = await createServerSupabase();

  const stats: Record<string, number> = {
    users: 0,
    startups: 0,
    programmes: 0,
    events: 0,
    mentors: 0,
    enquiries: 0,
    resources: 0,
    opportunities: 0,
  };

  let users: Record<string, unknown>[] = [];
  let startups: Record<string, unknown>[] = [];
  let enquiries: Record<string, unknown>[] = [];
  let cmsEntries: Record<string, unknown>[] = [];
  let auditLogs: Record<string, unknown>[] = [];

  if (supabase && adminCheck.allowed) {
    const [u, s, p, e, m, eq, r, o, cms, al] = await Promise.all([
      supabase.from("profiles").select("*").order("created_at", { ascending: false }).limit(50),
      supabase.from("startups").select("*").order("created_at", { ascending: false }).limit(50),
      supabase.from("programmes").select("id", { count: "exact", head: true }),
      supabase.from("events").select("id", { count: "exact", head: true }),
      supabase.from("mentors").select("id", { count: "exact", head: true }),
      supabase.from("contact_enquiries").select("*").order("created_at", { ascending: false }).limit(50),
      supabase.from("resources").select("id", { count: "exact", head: true }),
      supabase.from("district_opportunities").select("id", { count: "exact", head: true }),
      supabase.from("cms_content").select("*").order("key"),
      supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(50),
    ]);

    users = u.data ?? [];
    startups = s.data ?? [];
    enquiries = eq.data ?? [];
    cmsEntries = cms.data ?? [];
    auditLogs = al.data ?? [];

    stats.users = users.length;
    stats.startups = startups.length;
    stats.programmes = p.count ?? 0;
    stats.events = e.count ?? 0;
    stats.mentors = m.count ?? 0;
    stats.enquiries = enquiries.length;
    stats.resources = r.count ?? 0;
    stats.opportunities = o.count ?? 0;
  }

  return (
    <AdminDashboardClient
      configured={Boolean(supabase)}
      isAdmin={adminCheck.allowed}
      stats={stats}
      users={users}
      startups={startups}
      enquiries={enquiries}
      cmsEntries={cmsEntries}
      auditLogs={auditLogs}
    />
  );
}
