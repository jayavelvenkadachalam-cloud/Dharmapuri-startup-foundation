"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createServerSupabase } from "@/lib/supabase/server";
import { sendEmailNotification } from "@/lib/email";
import { slugify, validateUploadFile } from "@/lib/utils";

export type ActionResult = {
  ok: boolean;
  messageEn: string;
  messageTa: string;
  demo?: boolean;
};

const contactSchema = z.object({
  enquiry_type: z.enum(["general", "partnership", "mentor_interest", "media"]).default("general"),
  full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  organization: z.string().trim().max(160).optional().or(z.literal("")),
  subject: z.string().trim().min(3).max(200),
  message: z.string().trim().min(10).max(4000),
});

export async function submitContactEnquiry(formData: FormData): Promise<ActionResult> {
  const parsed = contactSchema.safeParse({
    enquiry_type: formData.get("enquiry_type") || "general",
    full_name: formData.get("full_name"),
    email: formData.get("email"),
    phone: formData.get("phone") || "",
    organization: formData.get("organization") || "",
    subject: formData.get("subject"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      messageEn: "Please complete all required fields with valid information.",
      messageTa: "தேவையான அனைத்து தகவல்களையும் சரியாகப் பூர்த்தி செய்யவும்.",
    };
  }

  const supabase = await createServerSupabase();
  if (!supabase) {
    return {
      ok: true,
      demo: true,
      messageEn: "Enquiry validated in demo mode. Connect Supabase in .env.local to persist submissions.",
      messageTa: "மாதிரி பயன்முறையில் விசாரணை சரிபார்க்கப்பட்டது. தரவைச் சேமிக்க Supabase இணைப்பைச் சேர்க்கவும்.",
    };
  }

  const { error } = await supabase.from("contact_enquiries").insert({
    ...parsed.data,
    phone: parsed.data.phone || null,
    organization: parsed.data.organization || null,
  });

  if (error) {
    return {
      ok: false,
      messageEn: "Unable to save your enquiry right now. Please try again.",
      messageTa: "உங்கள் விசாரணையைச் சேமிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    };
  }

  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL;
  if (adminEmail) {
    await sendEmailNotification({
      to: adminEmail,
      subject: `[DSF Enquiry] ${parsed.data.subject}`,
      html: `<p><strong>Type:</strong> ${parsed.data.enquiry_type}</p><p><strong>From:</strong> ${parsed.data.full_name} (${parsed.data.email})</p><p>${parsed.data.message}</p>`,
    });
  }

  revalidatePath("/admin");
  return {
    ok: true,
    messageEn: "Thank you! Your enquiry has been received by Dharmapuri Startup Foundation.",
    messageTa: "நன்றி! உங்கள் விசாரணை தர்மபுரி ஸ்டார்ட்அப் அறக்கட்டளைக்குப் பெறப்பட்டது.",
  };
}

const startupSchema = z.object({
  name_en: z.string().trim().min(2).max(120),
  name_ta: z.string().trim().min(2).max(120),
  tagline_en: z.string().trim().min(5).max(200),
  tagline_ta: z.string().trim().min(5).max(200),
  description_en: z.string().trim().min(20).max(5000),
  description_ta: z.string().trim().min(10).max(5000),
  problem_en: z.string().trim().max(2000).optional().or(z.literal("")),
  problem_ta: z.string().trim().max(2000).optional().or(z.literal("")),
  solution_en: z.string().trim().max(2000).optional().or(z.literal("")),
  solution_ta: z.string().trim().max(2000).optional().or(z.literal("")),
  industry: z.string().trim().min(2).max(80),
  stage: z.enum(["idea", "prototype", "mvp", "early_revenue", "growth"]),
  location: z.string().trim().min(2).max(120),
  team_size: z.coerce.number().int().min(1).max(5000).default(1),
  founded_year: z.coerce.number().int().min(1990).max(2030).optional().or(z.literal(0)),
  website_url: z.string().trim().url().optional().or(z.literal("")),
  contact_email: z.string().trim().email(),
  founder_name: z.string().trim().min(2).max(120),
});

export async function submitStartupProfile(formData: FormData): Promise<ActionResult> {
  const parsed = startupSchema.safeParse({
    name_en: formData.get("name_en"),
    name_ta: formData.get("name_ta"),
    tagline_en: formData.get("tagline_en"),
    tagline_ta: formData.get("tagline_ta"),
    description_en: formData.get("description_en"),
    description_ta: formData.get("description_ta"),
    problem_en: formData.get("problem_en") || "",
    problem_ta: formData.get("problem_ta") || "",
    solution_en: formData.get("solution_en") || "",
    solution_ta: formData.get("solution_ta") || "",
    industry: formData.get("industry"),
    stage: formData.get("stage"),
    location: formData.get("location") || "Dharmapuri",
    team_size: formData.get("team_size") || 1,
    founded_year: formData.get("founded_year") ? Number(formData.get("founded_year")) : 0,
    website_url: formData.get("website_url") || "",
    contact_email: formData.get("contact_email"),
    founder_name: formData.get("founder_name"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      messageEn: "Please check all required startup fields and valid URL/email formats.",
      messageTa: "ஸ்டார்ட்அப் விவரங்கள், மின்னஞ்சல் மற்றும் இணையதள முகவரியைச் சரிபார்க்கவும்.",
    };
  }

  // Validate optional uploaded files
  const logoFile = formData.get("logo");
  const deckFile = formData.get("pitch_deck");
  if (logoFile instanceof File && logoFile.size > 0) {
    const check = validateUploadFile(logoFile, "image");
    if (!check.ok) return { ok: false, messageEn: check.errorEn, messageTa: check.errorTa };
  }
  if (deckFile instanceof File && deckFile.size > 0) {
    const check = validateUploadFile(deckFile, "document");
    if (!check.ok) return { ok: false, messageEn: check.errorEn, messageTa: check.errorTa };
  }

  const supabase = await createServerSupabase();
  if (!supabase) {
    return {
      ok: true,
      demo: true,
      messageEn: "Startup submission validated in demo mode. Connect Supabase to persist and review real startups.",
      messageTa: "மாதிரி பயன்முறையில் ஸ்டார்ட்அப் பதிவு சரிபார்க்கப்பட்டது. உண்மையான பதிவுகளைச் சேமிக்க Supabase இணைப்பைச் சேர்க்கவும்.",
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      ok: false,
      messageEn: "Please log in before submitting a startup profile.",
      messageTa: "ஸ்டார்ட்அப் சுயவிவரத்தைச் சமர்ப்பிக்க முதலில் உள்நுழையவும்.",
    };
  }

  let logoUrl: string | null = null;
  let pitchDeckUrl: string | null = null;

  if (logoFile instanceof File && logoFile.size > 0) {
    const ext = logoFile.type === "image/png" ? "png" : logoFile.type === "image/webp" ? "webp" : "jpg";
    const path = `logos/${user.id}/${Date.now()}.${ext}`;
    const { error: uploadErr } = await supabase.storage.from("dsf-uploads").upload(path, logoFile, {
      contentType: logoFile.type,
      upsert: false,
    });
    if (!uploadErr) {
      const { data } = supabase.storage.from("dsf-uploads").getPublicUrl(path);
      logoUrl = data.publicUrl;
    }
  }

  if (deckFile instanceof File && deckFile.size > 0) {
    const path = `decks/${user.id}/${Date.now()}.pdf`;
    const { error: uploadErr } = await supabase.storage.from("dsf-uploads").upload(path, deckFile, {
      contentType: deckFile.type,
      upsert: false,
    });
    if (!uploadErr) {
      const { data } = supabase.storage.from("dsf-uploads").getPublicUrl(path);
      pitchDeckUrl = data.publicUrl;
    }
  }

  const slug = `${slugify(parsed.data.name_en)}-${Date.now().toString(36).slice(-4)}`;
  const { data: startup, error } = await supabase
    .from("startups")
    .insert({
      slug,
      owner_id: user.id,
      name_en: parsed.data.name_en,
      name_ta: parsed.data.name_ta,
      tagline_en: parsed.data.tagline_en,
      tagline_ta: parsed.data.tagline_ta,
      description_en: parsed.data.description_en,
      description_ta: parsed.data.description_ta,
      problem_en: parsed.data.problem_en || null,
      problem_ta: parsed.data.problem_ta || null,
      solution_en: parsed.data.solution_en || null,
      solution_ta: parsed.data.solution_ta || null,
      industry: parsed.data.industry,
      stage: parsed.data.stage,
      location: parsed.data.location,
      team_size: parsed.data.team_size,
      founded_year: parsed.data.founded_year || null,
      website_url: parsed.data.website_url || null,
      contact_email: parsed.data.contact_email,
      logo_url: logoUrl,
      pitch_deck_url: pitchDeckUrl,
      status: "pending",
      is_demo: false,
    })
    .select("id")
    .single();

  if (error || !startup) {
    return {
      ok: false,
      messageEn: "Could not submit startup right now. Please try again.",
      messageTa: "ஸ்டார்ட்அப்பைச் சமர்ப்பிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    };
  }

  await supabase.from("startup_founders").insert({
    startup_id: startup.id,
    profile_id: user.id,
    name: parsed.data.founder_name,
    role_title_en: "Founder",
    role_title_ta: "நிறுவனர்",
    is_primary: true,
  });

  revalidatePath("/dashboard");
  revalidatePath("/admin");
  return {
    ok: true,
    messageEn: "Startup submitted! It is now pending review by the DSF admin team.",
    messageTa: "ஸ்டார்ட்அப் சமர்ப்பிக்கப்பட்டது! தற்போது நிர்வாகப் பிரிவின் சரிபார்ப்பில் உள்ளது.",
  };
}

const eventRegSchema = z.object({
  event_id: z.string().min(1),
  full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  organization: z.string().trim().max(160).optional().or(z.literal("")),
  role_type: z.string().trim().max(60).default("Student"),
});

export async function registerForEvent(formData: FormData): Promise<ActionResult> {
  const parsed = eventRegSchema.safeParse({
    event_id: formData.get("event_id"),
    full_name: formData.get("full_name"),
    email: formData.get("email"),
    phone: formData.get("phone") || "",
    organization: formData.get("organization") || "",
    role_type: formData.get("role_type") || "Student",
  });

  if (!parsed.success) {
    return {
      ok: false,
      messageEn: "Please enter a valid name and email address.",
      messageTa: "சரியான பெயர் மற்றும் மின்னஞ்சல் முகவரியை உள்ளிடவும்.",
    };
  }

  const supabase = await createServerSupabase();
  if (!supabase) {
    return {
      ok: true,
      demo: true,
      messageEn: "Event registration validated in demo mode. Connect Supabase to store registrations.",
      messageTa: "மாதிரி பயன்முறையில் நிகழ்வுப் பதிவு சரிபார்க்கப்பட்டது. தரவைச் சேமிக்க Supabase இணைப்பைச் சேர்க்கவும்.",
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { error } = await supabase.from("event_registrations").insert({
    ...parsed.data,
    user_id: user?.id ?? null,
    phone: parsed.data.phone || null,
    organization: parsed.data.organization || null,
  });

  if (error) {
    return {
      ok: false,
      messageEn: error.code === "23505" ? "You are already registered with this email." : "Could not complete registration.",
      messageTa: error.code === "23505" ? "இந்த மின்னஞ்சலில் ஏற்கனவே பதிவு செய்துள்ளீர்கள்." : "பதிவை முடிக்க முடியவில்லை.",
    };
  }

  return {
    ok: true,
    messageEn: "Registered successfully! Event updates will be shared to your email.",
    messageTa: "வெற்றிகரமாகப் பதிவு செய்யப்பட்டது! நிகழ்வுத் தகவல்கள் உங்கள் மின்னஞ்சலுக்கு அனுப்பப்படும்.",
  };
}

const programmeAppSchema = z.object({
  programme_id: z.string().min(1),
  applicant_name: z.string().trim().min(2).max(120),
  applicant_email: z.string().trim().email(),
  applicant_phone: z.string().trim().max(30).optional().or(z.literal("")),
  idea_summary: z.string().trim().min(20).max(3000),
  stage: z.enum(["idea", "prototype", "mvp", "early_revenue", "growth"]).default("idea"),
});

export async function applyToProgramme(formData: FormData): Promise<ActionResult> {
  const parsed = programmeAppSchema.safeParse({
    programme_id: formData.get("programme_id"),
    applicant_name: formData.get("applicant_name"),
    applicant_email: formData.get("applicant_email"),
    applicant_phone: formData.get("applicant_phone") || "",
    idea_summary: formData.get("idea_summary"),
    stage: formData.get("stage") || "idea",
  });

  if (!parsed.success) {
    return {
      ok: false,
      messageEn: "Please complete all fields (idea summary at least 20 characters).",
      messageTa: "அனைத்துத் தகவல்களையும் பூர்த்தி செய்யவும் (யோசனை சுருக்கம் குறைந்தது 20 எழுத்துகள்).",
    };
  }

  const supabase = await createServerSupabase();
  if (!supabase) {
    return {
      ok: true,
      demo: true,
      messageEn: "Application validated in demo mode. Connect Supabase to submit live applications.",
      messageTa: "மாதிரி பயன்முறையில் விண்ணப்பம் சரிபார்க்கப்பட்டது. நேரடி விண்ணப்பத்திற்கு Supabase இணைப்பைச் சேர்க்கவும்.",
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      ok: false,
      messageEn: "Please log in to submit a programme application.",
      messageTa: "திட்டத்திற்கு விண்ணப்பிக்க முதலில் உள்நுழையவும்.",
    };
  }

  const { error } = await supabase.from("programme_applications").insert({
    ...parsed.data,
    applicant_id: user.id,
    applicant_phone: parsed.data.applicant_phone || null,
  });

  if (error) {
    return {
      ok: false,
      messageEn: "Could not submit your application. Please try again.",
      messageTa: "உங்கள் விண்ணப்பத்தைச் சமர்ப்பிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    };
  }

  revalidatePath("/dashboard");
  revalidatePath("/admin");
  return {
    ok: true,
    messageEn: "Programme application submitted successfully!",
    messageTa: "திட்ட விண்ணப்பம் வெற்றிகரமாகச் சமர்ப்பிக்கப்பட்டது!",
  };
}

const mentorshipSchema = z.object({
  mentor_id: z.string().min(1),
  topic: z.string().trim().min(3).max(200),
  message: z.string().trim().min(15).max(2000),
  preferred_mode: z.enum(["online", "in_person", "email"]).default("online"),
});

export async function submitMentorshipRequest(formData: FormData): Promise<ActionResult> {
  const parsed = mentorshipSchema.safeParse({
    mentor_id: formData.get("mentor_id"),
    topic: formData.get("topic"),
    message: formData.get("message"),
    preferred_mode: formData.get("preferred_mode") || "online",
  });

  if (!parsed.success) {
    return {
      ok: false,
      messageEn: "Please provide a clear topic and message (min 15 characters).",
      messageTa: "தெளிவான தலைப்பு மற்றும் செய்தியை (குறைந்தது 15 எழுத்துகள்) உள்ளிடவும்.",
    };
  }

  const supabase = await createServerSupabase();
  if (!supabase) {
    return {
      ok: true,
      demo: true,
      messageEn: "Mentorship request validated in demo mode. Connect Supabase to persist requests.",
      messageTa: "மாதிரி பயன்முறையில் வழிகாட்டல் கோரிக்கை சரிபார்க்கப்பட்டது. தரவைச் சேமிக்க Supabase இணைப்பைச் சேர்க்கவும்.",
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      ok: false,
      messageEn: "Please log in to request mentorship.",
      messageTa: "வழிகாட்டல் கோர முதலில் உள்நுழையவும்.",
    };
  }

  const { error } = await supabase.from("mentorship_requests").insert({
    ...parsed.data,
    requester_id: user.id,
  });

  if (error) {
    return {
      ok: false,
      messageEn: "Could not submit mentorship request.",
      messageTa: "வழிகாட்டல் கோரிக்கையைச் சமர்ப்பிக்க முடியவில்லை.",
    };
  }

  return {
    ok: true,
    messageEn: "Mentorship request sent for review!",
    messageTa: "வழிகாட்டல் கோரிக்கை பரிசீலனைக்கு அனுப்பப்பட்டது!",
  };
}

const mentorApplySchema = z.object({
  name_en: z.string().trim().min(2).max(120),
  name_ta: z.string().trim().min(2).max(120),
  title_en: z.string().trim().min(2).max(140),
  title_ta: z.string().trim().min(2).max(140),
  organization: z.string().trim().max(160).optional().or(z.literal("")),
  expertise: z.string().trim().min(2).max(300),
  bio_en: z.string().trim().min(20).max(2000),
  bio_ta: z.string().trim().min(10).max(2000),
});

export async function applyAsMentor(formData: FormData): Promise<ActionResult> {
  const parsed = mentorApplySchema.safeParse({
    name_en: formData.get("name_en"),
    name_ta: formData.get("name_ta"),
    title_en: formData.get("title_en"),
    title_ta: formData.get("title_ta"),
    organization: formData.get("organization") || "",
    expertise: formData.get("expertise"),
    bio_en: formData.get("bio_en"),
    bio_ta: formData.get("bio_ta"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      messageEn: "Please complete all required mentor registration fields.",
      messageTa: "தேவையான அனைத்து வழிகாட்டிப் பதிவுத் தகவல்களையும் பூர்த்தி செய்யவும்.",
    };
  }

  const supabase = await createServerSupabase();
  if (!supabase) {
    return {
      ok: true,
      demo: true,
      messageEn: "Mentor registration validated in demo mode. Connect Supabase to persist applications.",
      messageTa: "மாதிரி பயன்முறையில் வழிகாட்டிப் பதிவு சரிபார்க்கப்பட்டது.",
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      ok: false,
      messageEn: "Please log in to register as a mentor.",
      messageTa: "வழிகாட்டியாகப் பதிவு செய்ய முதலில் உள்நுழையவும்.",
    };
  }

  const expertiseList = parsed.data.expertise
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 10);

  const { error } = await supabase.from("mentors").insert({
    slug: `${slugify(parsed.data.name_en)}-${Date.now().toString(36).slice(-4)}`,
    profile_id: user.id,
    name_en: parsed.data.name_en,
    name_ta: parsed.data.name_ta,
    title_en: parsed.data.title_en,
    title_ta: parsed.data.title_ta,
    organization: parsed.data.organization || null,
    expertise: expertiseList,
    bio_en: parsed.data.bio_en,
    bio_ta: parsed.data.bio_ta,
    status: "pending",
    is_demo: false,
  });

  if (error) {
    return {
      ok: false,
      messageEn: "Could not submit mentor application.",
      messageTa: "வழிகாட்டி விண்ணப்பத்தைச் சமர்ப்பிக்க முடியவில்லை.",
    };
  }

  return {
    ok: true,
    messageEn: "Mentor profile submitted for admin review!",
    messageTa: "வழிகாட்டி சுயவிவரம் நிர்வாகச் சரிபார்ப்பிற்கு அனுப்பப்பட்டது!",
  };
}
