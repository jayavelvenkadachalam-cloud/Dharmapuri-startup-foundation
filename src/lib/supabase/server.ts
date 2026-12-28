import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { isSupabaseConfigured } from "./client";

export { isSupabaseConfigured };

export async function createServerSupabase() {
  if (!isSupabaseConfigured()) {
    return null;
  }
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: Array<{ name: string; value: string; options?: Record<string, unknown> }>) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Called from a Server Component; middleware handles session refresh.
          }
        },
      },
    }
  );
}

export async function getCurrentUserProfile() {
  const supabase = await createServerSupabase();
  if (!supabase) return { user: null, profile: null, configured: false };

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { user: null, profile: null, configured: true };

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return { user, profile, configured: true };
}

export async function requireAdmin() {
  const { user, profile, configured } = await getCurrentUserProfile();
  if (!configured) {
    return { allowed: false as const, reason: "supabase_not_configured" as const, user: null, profile: null };
  }
  if (!user || !profile) {
    return { allowed: false as const, reason: "unauthenticated" as const, user: null, profile: null };
  }
  if (profile.role !== "admin" || !profile.is_active) {
    return { allowed: false as const, reason: "forbidden" as const, user, profile };
  }
  return { allowed: true as const, reason: null, user, profile };
}
