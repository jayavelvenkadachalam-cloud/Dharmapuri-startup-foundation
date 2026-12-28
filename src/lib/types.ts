export type Language = "en" | "ta";

export type UserRole = "user" | "founder" | "mentor" | "admin";
export type ApprovalStatus = "draft" | "pending" | "approved" | "rejected" | "archived";
export type ApplicationStatus =
  | "submitted"
  | "under_review"
  | "shortlisted"
  | "accepted"
  | "rejected"
  | "withdrawn";
export type StartupStage = "idea" | "prototype" | "mvp" | "early_revenue" | "growth";

export const STARTUP_INDUSTRIES = [
  { id: "agriculture-agritech", en: "Agriculture and AgriTech", ta: "வேளாண்மை மற்றும் வேளாண் தொழில்நுட்பம்" },
  { id: "food-processing", en: "Food Processing", ta: "உணவுப் பதப்படுத்தல்" },
  { id: "healthcare", en: "Healthcare", ta: "சுகாதாரம்" },
  { id: "education-edtech", en: "Education and EdTech", ta: "கல்வி மற்றும் கல்வித் தொழில்நுட்பம்" },
  { id: "ai-software", en: "AI and Software", ta: "செயற்கை நுண்ணறிவு மற்றும் மென்பொருள்" },
  { id: "manufacturing", en: "Manufacturing", ta: "உற்பத்தி" },
  { id: "engineering", en: "Engineering", ta: "பொறியியல்" },
  { id: "tourism", en: "Tourism", ta: "சுற்றுலா" },
  { id: "rural-innovation", en: "Rural Innovation", ta: "கிராமப்புற புதுமை" },
  { id: "social-entrepreneurship", en: "Social Entrepreneurship", ta: "சமூகத் தொழில்முனைவு" },
  { id: "digital-services", en: "Digital Services", ta: "டிஜிட்டல் சேவைகள்" },
  { id: "clean-technology", en: "Clean Technology", ta: "தூய்மைத் தொழில்நுட்பம்" },
] as const;

export const STARTUP_STAGES: { id: StartupStage; en: string; ta: string }[] = [
  { id: "idea", en: "Idea Stage", ta: "யோசனை நிலை" },
  { id: "prototype", en: "Prototype", ta: "முன்மாதிரி" },
  { id: "mvp", en: "MVP", ta: "குறைந்தபட்ச தயாரிப்பு (MVP)" },
  { id: "early_revenue", en: "Early Revenue", ta: "ஆரம்ப வருவாய்" },
  { id: "growth", en: "Growth", ta: "வளர்ச்சி நிலை" },
];

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  full_name_ta?: string | null;
  phone?: string | null;
  city?: string | null;
  bio_en?: string | null;
  bio_ta?: string | null;
  avatar_url?: string | null;
  linkedin_url?: string | null;
  organization?: string | null;
  preferred_language: Language;
  role: UserRole;
  is_active: boolean;
  created_at: string;
  updated_at?: string;
}

export interface StartupFounder {
  id: string;
  startup_id: string;
  name: string;
  role_title_en: string;
  role_title_ta?: string | null;
  linkedin_url?: string | null;
  is_primary?: boolean;
}

export interface Startup {
  id: string;
  slug: string;
  owner_id: string;
  name_en: string;
  name_ta: string;
  tagline_en: string;
  tagline_ta: string;
  description_en: string;
  description_ta: string;
  problem_en?: string | null;
  problem_ta?: string | null;
  solution_en?: string | null;
  solution_ta?: string | null;
  industry: string;
  stage: StartupStage;
  location: string;
  founded_year?: number | null;
  team_size?: number | null;
  website_url?: string | null;
  logo_url?: string | null;
  cover_image_url?: string | null;
  pitch_deck_url?: string | null;
  contact_email?: string | null;
  status: ApprovalStatus;
  is_featured: boolean;
  is_demo: boolean;
  review_notes?: string | null;
  founders?: StartupFounder[];
  created_at: string;
}

export interface Programme {
  id: string;
  slug: string;
  title_en: string;
  title_ta: string;
  summary_en: string;
  summary_ta: string;
  description_en: string;
  description_ta: string;
  eligibility_en?: string | null;
  eligibility_ta?: string | null;
  benefits_en?: string | null;
  benefits_ta?: string | null;
  category: string;
  duration_en?: string | null;
  duration_ta?: string | null;
  format?: string | null;
  application_deadline?: string | null;
  start_date?: string | null;
  cover_image_url?: string | null;
  is_open: boolean;
  is_demo: boolean;
  status: ApprovalStatus;
}

export interface Mentor {
  id: string;
  slug: string;
  profile_id?: string | null;
  name_en: string;
  name_ta: string;
  title_en: string;
  title_ta: string;
  organization?: string | null;
  expertise: string[];
  bio_en: string;
  bio_ta: string;
  availability_en?: string | null;
  availability_ta?: string | null;
  languages: string[];
  avatar_url?: string | null;
  linkedin_url?: string | null;
  status: ApprovalStatus;
  is_demo: boolean;
}

export interface EventItem {
  id: string;
  slug: string;
  title_en: string;
  title_ta: string;
  summary_en: string;
  summary_ta: string;
  description_en: string;
  description_ta: string;
  event_type: string;
  start_at: string;
  end_at?: string | null;
  venue_en: string;
  venue_ta: string;
  mode: "in_person" | "online" | "hybrid";
  capacity?: number | null;
  registration_open: boolean;
  cover_image_url?: string | null;
  is_demo: boolean;
  status: ApprovalStatus;
}

export interface FundingOpportunity {
  id: string;
  slug: string;
  title_en: string;
  title_ta: string;
  provider_en: string;
  provider_ta: string;
  funding_type: string;
  amount_range_en?: string | null;
  amount_range_ta?: string | null;
  eligibility_en: string;
  eligibility_ta: string;
  description_en: string;
  description_ta: string;
  application_url?: string | null;
  deadline?: string | null;
  is_verified: boolean;
  is_demo: boolean;
  status: ApprovalStatus;
}

export interface ResourceItem {
  id: string;
  slug: string;
  title_en: string;
  title_ta: string;
  summary_en: string;
  summary_ta: string;
  content_en: string;
  content_ta: string;
  category: string;
  format: string;
  external_url?: string | null;
  file_url?: string | null;
  reading_time_minutes?: number | null;
  is_demo: boolean;
  status: ApprovalStatus;
}

export interface DistrictOpportunity {
  id: string;
  slug: string;
  title_en: string;
  title_ta: string;
  category: string;
  summary_en: string;
  summary_ta: string;
  potential_ideas_en: string[];
  potential_ideas_ta: string[];
  local_context_en: string;
  local_context_ta: string;
  research_status: "potential" | "under_study" | "verified";
  cover_image_url?: string | null;
  is_demo: boolean;
  status: ApprovalStatus;
}

export interface ContactEnquiry {
  id: string;
  enquiry_type: "general" | "partnership" | "mentor_interest" | "media";
  full_name: string;
  email: string;
  phone?: string | null;
  organization?: string | null;
  subject: string;
  message: string;
  status: "new" | "in_progress" | "resolved" | "archived";
  admin_notes?: string | null;
  created_at: string;
}

export interface NotificationItem {
  id: string;
  user_id: string;
  title_en: string;
  title_ta: string;
  message_en: string;
  message_ta: string;
  link_url?: string | null;
  is_read: boolean;
  created_at: string;
}

export interface AuditLog {
  id: string;
  actor_id?: string | null;
  actor_email?: string | null;
  action: string;
  entity_type: string;
  entity_id?: string | null;
  details: Record<string, unknown>;
  created_at: string;
}
