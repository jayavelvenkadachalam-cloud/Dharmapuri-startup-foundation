import { createServerSupabase, getCurrentUserProfile } from "@/lib/supabase/server";
import { FounderDashboardClient } from "@/components/dashboard/FounderDashboardClient";
import type { Profile } from "@/lib/types";

export default async function DashboardPage() {
  const { user, profile, configured } = await getCurrentUserProfile();
  const supabase = await createServerSupabase();

  let startups: Record<string, unknown>[] = [];
  let applications: Record<string, unknown>[] = [];
  let mentorshipRequests: Record<string, unknown>[] = [];
  let eventRegs: Record<string, unknown>[] = [];
  let savedResources: Record<string, unknown>[] = [];
  let notifications: Record<string, unknown>[] = [];

  if (supabase && user) {
    const [s, a, m, e, sr, n] = await Promise.all([
      supabase.from("startups").select("*").eq("owner_id", user.id),
      supabase.from("programme_applications").select("*").eq("applicant_id", user.id),
      supabase.from("mentorship_requests").select("*").eq("requester_id", user.id),
      supabase.from("event_registrations").select("*").eq("user_id", user.id),
      supabase.from("saved_resources").select("*").eq("user_id", user.id),
      supabase.from("notifications").select("*").eq("user_id", user.id),
    ]);
    startups = s.data ?? [];
    applications = a.data ?? [];
    mentorshipRequests = m.data ?? [];
    eventRegs = e.data ?? [];
    savedResources = sr.data ?? [];
    notifications = n.data ?? [];
  }

  return (
    <FounderDashboardClient
      configured={configured}
      profile={profile as Profile | null}
      stats={{
        startups: startups.length,
        applications: applications.length,
        events: eventRegs.length,
        saved: savedResources.length,
        unread: notifications.filter((x) => !x.is_read).length,
      }}
      startups={startups}
      applications={applications}
      mentorshipRequests={mentorshipRequests}
      eventRegs={eventRegs}
      savedResources={savedResources}
      notifications={notifications}
    />
  );
}
