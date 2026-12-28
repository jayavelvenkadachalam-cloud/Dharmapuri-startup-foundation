import { createServerSupabase } from "@/lib/supabase/server";
import type {
  DistrictOpportunity,
  EventItem,
  FundingOpportunity,
  Mentor,
  Programme,
  ResourceItem,
  Startup,
} from "@/lib/types";
import {
  DEMO_EVENTS,
  DEMO_FUNDING,
  DEMO_MENTORS,
  DEMO_OPPORTUNITIES,
  DEMO_PROGRAMMES,
  DEMO_RESOURCES,
  DEMO_STARTUPS,
} from "./demo";

export async function getStartups(filters?: {
  q?: string;
  industry?: string;
  stage?: string;
}): Promise<{ data: Startup[]; isDemoFallback: boolean }> {
  const supabase = await createServerSupabase();
  if (supabase) {
    let query = supabase
      .from("startups")
      .select("*, founders:startup_founders(*)")
      .eq("status", "approved")
      .order("is_featured", { ascending: false })
      .order("created_at", { ascending: false });

    if (filters?.industry && filters.industry !== "all") {
      query = query.eq("industry", filters.industry);
    }
    if (filters?.stage && filters.stage !== "all") {
      query = query.eq("stage", filters.stage);
    }
    const { data, error } = await query;
    if (!error && data && data.length > 0) {
      const q = filters?.q?.trim().toLowerCase();
      const filtered = q
        ? (data as Startup[]).filter(
            (s) =>
              s.name_en.toLowerCase().includes(q) ||
              s.name_ta.toLowerCase().includes(q) ||
              s.tagline_en.toLowerCase().includes(q) ||
              s.tagline_ta.toLowerCase().includes(q)
          )
        : (data as Startup[]);
      return { data: filtered, isDemoFallback: false };
    }
  }

  let items = [...DEMO_STARTUPS];
  if (filters?.industry && filters.industry !== "all") {
    items = items.filter((s) => s.industry === filters.industry);
  }
  if (filters?.stage && filters.stage !== "all") {
    items = items.filter((s) => s.stage === filters.stage);
  }
  if (filters?.q?.trim()) {
    const q = filters.q.trim().toLowerCase();
    items = items.filter(
      (s) =>
        s.name_en.toLowerCase().includes(q) ||
        s.name_ta.toLowerCase().includes(q) ||
        s.tagline_en.toLowerCase().includes(q) ||
        s.tagline_ta.toLowerCase().includes(q) ||
        s.location.toLowerCase().includes(q)
    );
  }
  return { data: items, isDemoFallback: true };
}

export async function getStartupBySlug(slug: string): Promise<Startup | null> {
  const supabase = await createServerSupabase();
  if (supabase) {
    const { data } = await supabase
      .from("startups")
      .select("*, founders:startup_founders(*)")
      .eq("slug", slug)
      .maybeSingle();
    if (data) return data as Startup;
  }
  return DEMO_STARTUPS.find((s) => s.slug === slug) ?? null;
}

export async function getProgrammes(): Promise<{ data: Programme[]; isDemoFallback: boolean }> {
  const supabase = await createServerSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("programmes")
      .select("*")
      .eq("status", "approved")
      .order("created_at", { ascending: false });
    if (!error && data && data.length > 0) return { data: data as Programme[], isDemoFallback: false };
  }
  return { data: DEMO_PROGRAMMES, isDemoFallback: true };
}

export async function getProgrammeBySlug(slug: string): Promise<Programme | null> {
  const supabase = await createServerSupabase();
  if (supabase) {
    const { data } = await supabase.from("programmes").select("*").eq("slug", slug).maybeSingle();
    if (data) return data as Programme;
  }
  return DEMO_PROGRAMMES.find((p) => p.slug === slug) ?? null;
}

export async function getMentors(): Promise<{ data: Mentor[]; isDemoFallback: boolean }> {
  const supabase = await createServerSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("mentors")
      .select("*")
      .eq("status", "approved")
      .order("created_at", { ascending: false });
    if (!error && data && data.length > 0) return { data: data as Mentor[], isDemoFallback: false };
  }
  return { data: DEMO_MENTORS, isDemoFallback: true };
}

export async function getMentorBySlug(slug: string): Promise<Mentor | null> {
  const supabase = await createServerSupabase();
  if (supabase) {
    const { data } = await supabase.from("mentors").select("*").eq("slug", slug).maybeSingle();
    if (data) return data as Mentor;
  }
  return DEMO_MENTORS.find((m) => m.slug === slug) ?? null;
}

export async function getEvents(): Promise<{ data: EventItem[]; isDemoFallback: boolean }> {
  const supabase = await createServerSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("status", "approved")
      .order("start_at", { ascending: true });
    if (!error && data && data.length > 0) return { data: data as EventItem[], isDemoFallback: false };
  }
  return { data: DEMO_EVENTS, isDemoFallback: true };
}

export async function getEventBySlug(slug: string): Promise<EventItem | null> {
  const supabase = await createServerSupabase();
  if (supabase) {
    const { data } = await supabase.from("events").select("*").eq("slug", slug).maybeSingle();
    if (data) return data as EventItem;
  }
  return DEMO_EVENTS.find((e) => e.slug === slug) ?? null;
}

export async function getFundingOpportunities(): Promise<{
  data: FundingOpportunity[];
  isDemoFallback: boolean;
}> {
  const supabase = await createServerSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("funding_opportunities")
      .select("*")
      .eq("status", "approved")
      .order("created_at", { ascending: false });
    if (!error && data && data.length > 0) {
      return { data: data as FundingOpportunity[], isDemoFallback: false };
    }
  }
  return { data: DEMO_FUNDING, isDemoFallback: true };
}

export async function getResources(): Promise<{ data: ResourceItem[]; isDemoFallback: boolean }> {
  const supabase = await createServerSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("resources")
      .select("*")
      .eq("status", "approved")
      .order("created_at", { ascending: false });
    if (!error && data && data.length > 0) return { data: data as ResourceItem[], isDemoFallback: false };
  }
  return { data: DEMO_RESOURCES, isDemoFallback: true };
}

export async function getResourceBySlug(slug: string): Promise<ResourceItem | null> {
  const supabase = await createServerSupabase();
  if (supabase) {
    const { data } = await supabase.from("resources").select("*").eq("slug", slug).maybeSingle();
    if (data) return data as ResourceItem;
  }
  return DEMO_RESOURCES.find((r) => r.slug === slug) ?? null;
}

export async function getDistrictOpportunities(): Promise<{
  data: DistrictOpportunity[];
  isDemoFallback: boolean;
}> {
  const supabase = await createServerSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("district_opportunities")
      .select("*")
      .eq("status", "approved")
      .order("created_at", { ascending: true });
    if (!error && data && data.length > 0) {
      return { data: data as DistrictOpportunity[], isDemoFallback: false };
    }
  }
  return { data: DEMO_OPPORTUNITIES, isDemoFallback: true };
}
