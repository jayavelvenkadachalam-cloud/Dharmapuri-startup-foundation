import { requireAdmin } from "@/lib/supabase/server";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";

export default async function AdminPage() {
  const adminCheck = await requireAdmin();
  return (
    <AdminDashboardClient
      configured={adminCheck.reason !== "supabase_not_configured"}
      isAdmin={adminCheck.allowed}
    />
  );
}
