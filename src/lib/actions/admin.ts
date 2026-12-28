"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabase, requireAdmin } from "@/lib/supabase/server";
import type { ApprovalStatus, UserRole } from "@/lib/types";
import type { ActionResult } from "./forms";

async function writeAudit(
  action: string,
  entityType: string,
  entityId: string,
  details: Record<string, unknown> = {}
) {
  const admin = await requireAdmin();
  if (!admin.allowed || !admin.user) return;
  const supabase = await createServerSupabase();
  if (!supabase) return;
  await supabase.from("audit_logs").insert({
    actor_id: admin.user.id,
    actor_email: admin.user.email,
    action,
    entity_type: entityType,
    entity_id: entityId,
    details,
  });
}

export async function updateStartupStatus(
  startupId: string,
  status: ApprovalStatus,
  notes?: string
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!admin.allowed) {
    return {
      ok: false,
      messageEn: "Administrator authorization required.",
      messageTa: "நிர்வாக அனுமதி தேவை.",
    };
  }

  const supabase = await createServerSupabase();
  if (!supabase) {
    return { ok: false, messageEn: "Supabase not configured.", messageTa: "Supabase அமைக்கப்படவில்லை." };
  }

  const { error } = await supabase
    .from("startups")
    .update({
      status,
      review_notes: notes ?? null,
      reviewed_by: admin.user.id,
      reviewed_at: new Date().toISOString(),
    })
    .eq("id", startupId);

  if (error) {
    return { ok: false, messageEn: "Failed to update startup status.", messageTa: "நிலையைப் புதுப்பிக்க முடியவில்லை." };
  }

  await writeAudit(`startup.${status}`, "startup", startupId, { notes });
  revalidatePath("/admin");
  revalidatePath("/startups");
  return { ok: true, messageEn: `Startup marked as ${status}.`, messageTa: "ஸ்டார்ட்அப் நிலை புதுப்பிக்கப்பட்டது." };
}

export async function updateUserRole(targetUserId: string, role: UserRole): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!admin.allowed) {
    return { ok: false, messageEn: "Administrator authorization required.", messageTa: "நிர்வாக அனுமதி தேவை." };
  }
  if (targetUserId === admin.user.id && role !== "admin") {
    return {
      ok: false,
      messageEn: "You cannot remove your own administrator role.",
      messageTa: "உங்கள் சொந்த நிர்வாகப் பொறுப்பை நீக்க முடியாது.",
    };
  }

  const supabase = await createServerSupabase();
  if (!supabase) {
    return { ok: false, messageEn: "Supabase not configured.", messageTa: "Supabase அமைக்கப்படவில்லை." };
  }

  const { error } = await supabase.from("profiles").update({ role }).eq("id", targetUserId);
  if (error) {
    return { ok: false, messageEn: "Failed to update user role.", messageTa: "பயனர் பொறுப்பைப் புதுப்பிக்க முடியவில்லை." };
  }

  await writeAudit("user.role_updated", "profile", targetUserId, { role });
  revalidatePath("/admin");
  return { ok: true, messageEn: "User role updated.", messageTa: "பயனர் பொறுப்பு புதுப்பிக்கப்பட்டது." };
}

export async function updateEnquiryStatus(
  enquiryId: string,
  status: "new" | "in_progress" | "resolved" | "archived"
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!admin.allowed) {
    return { ok: false, messageEn: "Administrator authorization required.", messageTa: "நிர்வாக அனுமதி தேவை." };
  }
  const supabase = await createServerSupabase();
  if (!supabase) {
    return { ok: false, messageEn: "Supabase not configured.", messageTa: "Supabase அமைக்கப்படவில்லை." };
  }

  const { error } = await supabase
    .from("contact_enquiries")
    .update({ status, handled_by: admin.user.id, updated_at: new Date().toISOString() })
    .eq("id", enquiryId);

  if (error) {
    return { ok: false, messageEn: "Failed to update enquiry.", messageTa: "விசாரணை நிலையைப் புதுப்பிக்க முடியவில்லை." };
  }

  await writeAudit(`enquiry.${status}`, "contact_enquiry", enquiryId);
  revalidatePath("/admin");
  return { ok: true, messageEn: "Enquiry status updated.", messageTa: "விசாரணை நிலை புதுப்பிக்கப்பட்டது." };
}

export async function updateCmsEntry(
  key: string,
  valueEn: string,
  valueTa: string
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (!admin.allowed) {
    return { ok: false, messageEn: "Administrator authorization required.", messageTa: "நிர்வாக அனுமதி தேவை." };
  }
  const supabase = await createServerSupabase();
  if (!supabase) {
    return { ok: false, messageEn: "Supabase not configured.", messageTa: "Supabase அமைக்கப்படவில்லை." };
  }

  const { error } = await supabase.from("cms_content").upsert({
    key,
    value_en: valueEn,
    value_ta: valueTa,
    updated_by: admin.user.id,
    updated_at: new Date().toISOString(),
  });

  if (error) {
    return { ok: false, messageEn: "Failed to save content.", messageTa: "உள்ளடக்கத்தைச் சேமிக்க முடியவில்லை." };
  }

  await writeAudit("cms.updated", "cms_content", key);
  revalidatePath("/admin");
  return { ok: true, messageEn: "Bilingual content saved.", messageTa: "இருமொழி உள்ளடக்கம் சேமிக்கப்பட்டது." };
}
