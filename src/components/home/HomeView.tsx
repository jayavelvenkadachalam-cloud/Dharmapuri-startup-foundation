"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  Briefcase,
  Building2,
  Calendar,
  Check,
  ChevronDown,
  Cpu,
  GraduationCap,
  Handshake,
  HeartPulse,
  Lock,
  MapPin,
  MessageSquareLock,
  QrCode,
  Rocket,
  Send,
  ShieldCheck,
  Sparkles,
  Sprout,
  Store,
  UserCheck,
  UserPlus,
  Users,
  Utensils,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import type { DistrictOpportunity, EventItem, Startup } from "@/lib/types";
import { formatDate, pickLang } from "@/lib/utils";
import { DemoNoticeBanner } from "@/components/layout/PageChrome";
import { HeroReel } from "./HeroReel";
import { PrivacyPreviewCard } from "./PrivacyPreviewCard";
import { FlipQrCard } from "./FlipQrCard";
import { AiAssistantPreview } from "./AiAssistantPreview";

const DHARMAPURI_HUBS = [
  { name: "Dharmapuri Town", ta: "தர்மபுரி நகரம்", focus: "Founders, Retail & Tech Services", members: "Central Hub" },
  { name: "Harur", ta: "அரூர்", focus: "Agri Trade & Food Processing", members: "Launch Hub" },
  { name: "Palacode", ta: "பாலக்கோடு", focus: "Tomato, Mango & Cold Chain", members: "Launch Hub" },
  { name: "Pennagaram", ta: "பென்னாகரம்", focus: "Rural Commerce & Tourism", members: "Upcoming" },
  { name: "Karimangalam", ta: "காரிமங்கலம்", focus: "MSMEs, Logistics & Supply", members: "Upcoming" },
  { name: "Pappireddipatti", ta: "பாப்பிரெட்டிப்பட்டி", focus: "Agriculture & Local Crafts", members: "Upcoming" },
  { name: "Nallampalli", ta: "நல்லம்பள்ளி", focus: "Manufacturing & Transport", members: "Upcoming" },
  { name: "Hogenakkal", ta: "ஒகேனக்கல்", focus: "Eco-Tourism & Hospitality", members: "Upcoming" },
];

const PROF_CATEGORIES = [
  { label: "Startup Founders", ta: "நிறுவனர்கள்", icon: Rocket },
  { label: "AgriTech & Farms", ta: "வேளாண் தொழில்நுட்பம்", icon: Sprout },
  { label: "Food & Exports", ta: "உணவுப் பதப்படுத்துதல்", icon: Utensils },
  { label: "Tech & Freelancers", ta: "தொழில்நுட்பம்", icon: Cpu },
  { label: "Students & Builders", ta: "மாணவர்கள்", icon: GraduationCap },
  { label: "Local Businesses", ta: "உள்ளூர் வணிகம்", icon: Store },
  { label: "Healthcare", ta: "மருத்துவம்", icon: HeartPulse },
  { label: "Manufacturing & MSME", ta: "உற்பத்தி துறை", icon: Building2 },
  { label: "Advisors & Mentors", ta: "வழிகாட்டிகள்", icon: Briefcase },
];

export function HomeView({
  startups,
  opportunities,
  events,
  isDemo,
}: {
  startups: Startup[];
  opportunities: DistrictOpportunity[];
  events: EventItem[];
  isDemo: boolean;
}) {
  const { lang, t } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const howSteps = [
    {
      icon: Users,
      title: lang === "ta" ? "கண்டறிந்து இணையுங்கள்" : "Discover & Connect",
      desc:
        lang === "ta"
          ? "தர்மபுரி முழுவதும் உள்ள தொழிலதிபர்கள், நிறுவனர்கள், மாணவர்கள் மற்றும் நிபுணர்களைத் தேடி இணையுங்கள்."
          : "Find verified entrepreneurs, business owners, freelancers, and students across Dharmapuri district.",
    },
    {
      icon: Lock,
      title: lang === "ta" ? "தனிப்பட்ட சமூகங்கள்" : "Run Private Communities",
      desc:
        lang === "ta"
          ? "உங்கள் வாடிக்கையாளர்கள், விநியோகஸ்தர்கள் அல்லது குழுவிற்கு அழைப்பு மூலம் மட்டுமே சேரும் சமூகங்களை உருவாக்குங்கள்."
          : "Create invite-only communities with link invitations, join approvals, and member moderation.",
    },
    {
      icon: Handshake,
      title: lang === "ta" ? "கூட்டு சமூகங்கள்" : "Collaborate Across Groups",
      desc:
        lang === "ta"
          ? "இரண்டு தனியார் வணிக குழுக்களை இணைத்து புதிய வாய்ப்புகள் மற்றும் கூட்டாண்மைகளை உருவாக்குங்கள்."
          : "Link two private communities to co-host meetups, share opportunities, and trade securely.",
    },
    {
      icon: ShieldCheck,
      title: lang === "ta" ? "பாதுகாப்பான & ஸ்பேம் இல்லாதது" : "Reviewed & Spam-Free",
      desc:
        lang === "ta"
          ? "தேவையற்ற விளம்பரங்கள் இல்லை. அனுமதிக்கப்பட்ட உறுப்பினர்கள் மற்றும் மதிப்பாய்வு செய்யப்பட்ட பதிவுகள் மட்டுமே."
          : "No unsolicited cold calls. Every profile carries privacy controls and community moderation.",
    },
  ];

  const networkJourney = [
    {
      step: "01",
      icon: Users,
      title: lang === "ta" ? "சுயவிவரத்தை அறியவும்" : "Preview profile first",
      desc: lang === "ta" ? "தொழில், இடம் மற்றும் ஆர்வங்களை மட்டும் பார்க்கவும்." : "See headline, sector, taluk, and public bio.",
    },
    {
      step: "02",
      icon: Send,
      title: lang === "ta" ? "கோரிக்கை அனுப்பவும்" : "Send a request",
      desc: lang === "ta" ? "குறுகிய அறிமுகக் குறிப்புடன் இணைப்பு கோரவும்." : "Include a short note explaining why you want to connect.",
    },
    {
      step: "03",
      icon: UserPlus,
      title: lang === "ta" ? "ஒப்புதலுக்காகக் காத்திருப்பு" : "Waits for their decision",
      desc: lang === "ta" ? "மறுபுறம் ஏற்கும் வரை தொடர்பு விவரம் பூட்டியிருக்கும்." : "Contact details remain strictly hidden while pending.",
    },
    {
      step: "04",
      icon: UserCheck,
      title: lang === "ta" ? "ஏற்றுக்கொண்டால் இணைப்பு" : "Accepted means connected",
      desc: lang === "ta" ? "அனுமதித்த பிறகு மட்டுமே நேரடி தொடர்பு திறக்கும்." : "Approved contact fields unlock only after mutual consent.",
    },
    {
      step: "05",
      icon: MessageSquareLock,
      title: lang === "ta" ? "மறுப்பை மதிக்கவும்" : "Respect a decline",
      desc: lang === "ta" ? "கோரிக்கை நிராகரிக்கப்பட்டால் மீண்டும் தொந்தரவு செய்ய முடியாது." : "Declined requests stay private with zero follow-up spam.",
    },
  ];

  const plans = [
    {
      name: lang === "ta" ? "டிஜிட்டல் இலவசம்" : "Digital Free",
      price: "₹0",
      period: lang === "ta" ? "/ எப்போதும் இலவசம்" : "forever",
      desc:
        lang === "ta"
          ? "மாணவர்கள் மற்றும் புதிய தொழில்முனைவோருக்கான தொடக்கத் திட்டம்."
          : "Great for students, aspiring founders, and curious local builders.",
      features:
        lang === "ta"
          ? [
              "பொது சமூகத்தில் அணுகல்",
              "தனிப்பட்ட/பொது சுயவிவர அமைப்பு",
              "மாதம் 10 நெட்வொர்க் கோரிக்கைகள்",
              "நிகழ்வுகள் & வளங்களைப் பார்க்கலாம்",
            ]
          : [
              "Access Public Dharmapuri community",
              "Public & Private profile visibility controls",
              "Send up to 10 network requests / month",
              "Browse startups, events & learning resources",
            ],
      cta: lang === "ta" ? "இலவசமாகத் தொடங்கு" : "Start Free",
      href: "/auth/register",
      featured: false,
    },
    {
      name: lang === "ta" ? "புரோ உறுப்பினர்" : "Pro Member",
      price: "₹499",
      period: lang === "ta" ? "/ ஆண்டுக்கு (மாதிரி)" : "/ year (indicative)",
      desc:
        lang === "ta"
          ? "தொழில் அதிபர்கள், ஃப்ரீலான்சர்கள் மற்றும் தீவிர நிறுவனர்களுக்காக."
          : "Designed for active founders, freelancers, and local business owners.",
      features:
        lang === "ta"
          ? [
              "வரம்பற்ற நெட்வொர்க் கோரிக்கைகள்",
              "தனிப்பட்ட சமூகத்தை உருவாக்கவும்",
              "பகிரக்கூடிய வணிக QR சுயவிவரம்",
              "AI வணிக உதவியாளர் முன்னோட்டம்",
            ]
          : [
              "Unlimited permission-based network requests",
              "Create & moderate private communities",
              "Shareable Business QR profile link",
              "AI Business Assistant grounded in approved facts",
            ],
      cta: lang === "ta" ? "புரோ திட்டத்தில் சேரவும்" : "Join as Pro Member",
      href: "/auth/register",
      featured: true,
    },
    {
      name: lang === "ta" ? "நிறுவன உறுப்பினர்" : "Founding Member",
      price: "₹1,299",
      period: lang === "ta" ? "ஒரே முறை (மாதிரி)" : "one-time (indicative)",
      desc:
        lang === "ta"
          ? "முதல் 100 தர்மபுரி முன்னோடி நிறுவனர்கள் மற்றும் வணிகத் தலைவர்களுக்கு."
          : "For the first 100 early supporters shaping Dharmapuri's business network.",
      features:
        lang === "ta"
          ? [
              "புரோ திட்டத்தின் அனைத்து அம்சங்களும்",
              "நிறுவன உறுப்பினர் பேட்ஜ்",
              "கூட்டு சமூகங்கள் (Collab) அணுகல்",
              "தனிப்பயன் QR / NFC அட்டை தயாராக உள்ளது",
            ]
          : [
              "Everything included in Pro Member",
              "Founding Member profile badge",
              "Host Collaborative (cross-group) communities",
              "Priority onboarding for physical QR/NFC card",
            ],
      cta: lang === "ta" ? "நிறுவன இடத்தைப் பெறுக" : "Claim Founding Spot",
      href: "/auth/register",
      featured: false,
    },
  ];

  const faqs = [
    {
      q:
        lang === "ta"
          ? "தர்மபுரி ஸ்டார்ட்அப் அறக்கட்டளை (DSF) ஒரு அதிகாரப்பூர்வ அரசு தளமா?"
          : "Is Dharmapuri Startup Foundation (DSF) a government-affiliated portal?",
      a:
        lang === "ta"
          ? "இல்லை. இது தர்மபுரி மாவட்ட தொழில்முனைவோர், மாணவர்கள் மற்றும் வணிகர்களுக்காக உருவாக்கப்பட்ட புதிய, சமூக-உந்துதல் தளமாகும். மாதிரி தரவுகள் அனைத்தும் DEMO DATA எனத் தெளிவாகக் குறிக்கப்பட்டுள்ளன."
          : "No. DSF is a new, community-driven startup networking platform built for Dharmapuri district. Any sample listings shown before live onboarding are clearly labelled DEMO DATA.",
    },
    {
      q:
        lang === "ta"
          ? "எனது தொலைபேசி எண் மற்றும் மின்னஞ்சல் பாதுகாப்பாக இருக்குமா?"
          : "Are my phone number and email kept private?",
      a:
        lang === "ta"
          ? "ஆம். ஒவ்வொரு உறுப்பினருக்கும் பொது/தனிப்பட்ட சுயவிவரக் கட்டுப்பாடுகள் உள்ளன. நீங்கள் நெட்வொர்க் கோரிக்கையை ஏற்றுக்கொண்ட பிறகே உங்கள் அனுமதித்த தொடர்பு விவரங்கள் காண்பிக்கப்படும்."
          : "Yes. Every member controls visibility field-by-field. In Private mode, your phone number, email, and WhatsApp are never exposed until you accept a member's connection request.",
    },
    {
      q:
        lang === "ta"
          ? "தனிப்பட்ட சமூகத்தை உருவாக்கி நண்பர்களை அழைக்க முடியுமா?"
          : "Can I create a private community and invite people by link?",
      a:
        lang === "ta"
          ? "ஆம். உரிமையாளர்கள் அழைப்பு இணைப்பை உருவாக்கலாம், சேரும் கோரிக்கைகளை ஏற்கலாம் அல்லது நிராகரிக்கலாம், மற்றும் மற்றொரு தனியார் சமூகத்துடன் கூட்டு (Collab) உருவாக்கலாம்."
          : "Yes. Community owners can generate invite links, review and approve/reject join requests, and connect with partner communities through Collaborative Communities.",
    },
    {
      q:
        lang === "ta"
          ? "AI வணிக உதவியாளர் எனது தனிப்பட்ட விவரங்களைப் பகிர்ந்து விடுமா?"
          : "Will the AI Business Assistant reveal private contact details?",
      a:
        lang === "ta"
          ? "இல்லை. AI உதவியாளர் நீங்கள் அனுமதித்த பொது சுயவிவரத் தகவல்களிலிருந்து மட்டுமே பதிலளிக்கும். தனிப்பட்ட எண்கள் அல்லது மின்னஞ்சல்கள் கேட்கப்பட்டால் அதை மறுத்து நெட்வொர்க் கோரிக்கை அனுப்ப அறிவுறுத்தும்."
          : "Never. It answers strictly from the approved public facts you choose to publish. If a visitor asks for private contact info, it refuses and prompts them to send a Network Request.",
    },
    {
      q:
        lang === "ta"
          ? "உறுப்பினர் கட்டணங்கள் தற்போது நேரடியாக வசூலிக்கப்படுகின்றனவா?"
          : "Are membership fees being charged right now?",
      a:
        lang === "ta"
          ? "தற்போதைய விலைகள் செயல்விளக்க (indicative) திட்டங்களாகக் காட்டப்பட்டுள்ளன. கட்டண நுழைவாயில் (payment gateway) மற்றும் நேரடி Supabase தரவுத்தளம் இணைக்கப்பட்ட பிறகே உண்மையான கட்டணம் செயல்படும்."
          : "No. Current pricing tiers are indicative previews for platform planning. Payments will only go live once explicitly configured with verified billing credentials.",
    },
  ];

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION (Dark Midnight + Gold + Ambient Glow) */}
      <section className="relative overflow-hidden bg-dsf-midnight text-white">
        <div className="hero-grid-pattern absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute -top-36 right-0 h-[460px] w-[460px] rounded-full bg-dsf-gold/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-[380px] w-[380px] rounded-full bg-dsf-cyan/15 blur-3xl" />

        <div className="dsf-container relative grid items-center gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="space-y-6 lg:col-span-7 animate-fade-up">
            <span className="dsf-kicker-dark">
              <Sparkles className="h-3.5 w-3.5 text-dsf-gold" />
              {lang === "ta"
                ? "தர்மபுரிக்கான தனியுரிமை-முதன்மை வணிக சமூகம்"
                : "Private & Public Business Communities for Dharmapuri"}
            </span>

            <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[56px]">
              {lang === "ta" ? (
                <>
                  உங்கள் மக்களைக் கண்டறியுங்கள்.
                  <span className="block text-dsf-gold-light">தர்மபுரியில் வளருங்கள்.</span>
                </>
              ) : (
                <>
                  Find your people.
                  <span className="block text-dsf-gold-light">Build in Dharmapuri.</span>
                </>
              )}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {lang === "ta"
                ? "தொழில்முனைவோர், ஸ்டார்ட்அப் நிறுவனர்கள், சிறு வணிக உரிமையாளர்கள், மாணவர்கள் மற்றும் ஃப்ரீலான்சர்களுக்கான நவீன வணிக நெட்வொர்க்கிங் தளம். பாதுகாப்பான கோரிக்கைகள், தனிப்பட்ட சமூகங்கள், QR அட்டைகள் மற்றும் AI உதவியாளருடன்."
                : "A modern networking and community platform for Dharmapuri's founders, small business owners, students, and freelancers. Discover members, run invite-only communities, share Business QR profiles, and stay completely spam-free."}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/auth/register" className="dsf-btn-gold px-6 py-3.5 text-sm">
                {lang === "ta" ? "நிறுவன உறுப்பினராக இணையுங்கள்" : "Join the Network"}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/#communities" className="dsf-btn-ghost-dark px-6 py-3.5 text-sm">
                {lang === "ta" ? "சமூகங்களை ஆராய்க" : "Explore Communities"}
              </Link>
            </div>

            <dl className="grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <dt className="font-display text-xl font-extrabold text-dsf-gold-light sm:text-2xl">
                  {lang === "ta" ? "8 மையங்கள்" : "8 Hubs"}
                </dt>
                <dd className="mt-0.5 text-xs text-slate-400">
                  {lang === "ta" ? "தர்மபுரி மாவட்டம் முழுவதும்" : "Across Dharmapuri taluks"}
                </dd>
              </div>
              <div className="border-l border-white/10 pl-4">
                <dt className="font-display text-xl font-extrabold text-dsf-cyan sm:text-2xl">
                  QR + AI
                </dt>
                <dd className="mt-0.5 text-xs text-slate-400">
                  {lang === "ta" ? "அங்கீகரிக்கப்பட்ட சுயவிவரம்" : "Approved profile card"}
                </dd>
              </div>
              <div className="border-l border-white/10 pl-4">
                <dt className="font-display text-xl font-extrabold text-emerald-300 sm:text-2xl">
                  {lang === "ta" ? "பாதுகாப்பு" : "Private"}
                </dt>
                <dd className="mt-0.5 text-xs text-slate-400">
                  {lang === "ta" ? "அனுமதி இல்லாமல் தொடர்பு இல்லை" : "Consent-first networking"}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <HeroReel lang={lang} />
          </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS (Crisp Light Surface) */}
      <section className="border-b border-dsf-border bg-white py-20 lg:py-24">
        <div className="dsf-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="dsf-kicker">{lang === "ta" ? "எப்படி செயல்படுகிறது" : "How It Works"}</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-dsf-midnight sm:text-4xl">
              {lang === "ta"
                ? "நம்பிக்கையான உள்ளூர் வணிக நெட்வொர்க்கிற்காக வடிவமைக்கப்பட்டது"
                : "Built for real, trusted local networking"}
            </h2>
            <p className="mt-3 text-base text-dsf-muted">
              {lang === "ta"
                ? "தேவையற்ற விளம்பரக் குழப்பங்கள் இல்லாமல், உண்மையான வணிக உறவுகளையும் கற்றலையும் வளர்க்கும் எளிய தளம்."
                : "Four clear pillars that turn local introductions into lasting collaborations across Dharmapuri."}
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {howSteps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="dsf-card flex flex-col p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-dsf-midnight text-dsf-gold-light">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-dsf-midnight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-dsf-muted">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. NETWORK REQUEST JOURNEY */}
      <section id="network" className="scroll-mt-24 bg-dsf-surface py-20 lg:py-24">
        <div className="dsf-container">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="dsf-kicker">
                {lang === "ta" ? "நெட்வொர்க் கோரிக்கைகள்" : "Permission-First Networking"}
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-dsf-midnight sm:text-4xl">
                {lang === "ta"
                  ? "அறிமுகம் முதல் உண்மையான இணைப்பு வரை"
                  : "From hello to a real connection"}
              </h2>
            </div>
            <Link href="/auth/register" className="dsf-btn-secondary w-fit">
              {lang === "ta" ? "சுயவிவரத்தை உருவாக்கவும்" : "Create your profile"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3 lg:grid-cols-5">
            {networkJourney.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-dsf-border bg-white p-5 shadow-sm transition hover:border-dsf-cyan/50 hover:shadow-card"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-extrabold tracking-widest text-dsf-gold-dark">
                      STEP {item.step}
                    </span>
                    <Icon className="h-4 w-4 text-dsf-cyan-dark" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-dsf-midnight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-dsf-muted">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PROFILES & PRIVACY PREVIEW */}
      <section id="privacy" className="scroll-mt-24 border-y border-dsf-border bg-white py-20 lg:py-24">
        <div className="dsf-container grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <span className="dsf-kicker">
              {lang === "ta" ? "சுயவிவரம் & தனியுரிமை" : "Profiles & Privacy"}
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-dsf-midnight sm:text-4xl">
              {lang === "ta"
                ? "உங்கள் தகவலில் எது தெரியும் என்பதை நீங்களே முடிவு செய்யுங்கள்"
                : "You decide what members see"}
            </h2>
            <p className="text-base leading-relaxed text-dsf-muted">
              {lang === "ta"
                ? "ஒவ்வொரு உறுப்பினரும் தங்கள் சுயவிவரத்தை பொது அல்லது தனிப்பட்டதாக மாற்றலாம். தொலைபேசி எண், மின்னஞ்சல் மற்றும் வாட்ஸ்அப் விவரங்கள் உங்கள் அனுமதி இல்லாமல் ஒருபோதும் பகிரப்படாது."
                : "Switch any time between Public and Private profile visibility. Phone numbers, emails, and WhatsApp links are strictly hidden unless you opt in or approve a member's connection request."}
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                {lang === "ta" ? "புல வாரியான தனியுரிமை அமைப்புகள்" : "Field-level contact privacy toggles"}
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                {lang === "ta" ? "நிராகரிக்கப்பட்ட கோரிக்கைகளில் தொந்தரவு இல்லை" : "No cold spam from unapproved accounts"}
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                {lang === "ta" ? "AI உதவியாளருக்கும் தனிப்பட்ட கட்டுப்பாடு" : "Separate opt-in for AI assistant answers"}
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <PrivacyPreviewCard lang={lang} />
          </div>
        </div>
      </section>

      {/* 5. EXPLORE COMMUNITIES (Public, Private, Collaborative) */}
      <section id="communities" className="scroll-mt-24 bg-dsf-midnight py-20 text-white lg:py-24">
        <div className="dsf-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="dsf-kicker-dark">
              {lang === "ta" ? "சமூகங்களை ஆராய்க" : "Explore Communities"}
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {lang === "ta"
                ? "ஒவ்வொரு வணிகத் தேவைக்கும் தனித்தனி சமூக இடங்கள்"
                : "Three ways to build your circle"}
            </h2>
            <p className="mt-3 text-base text-slate-300">
              {lang === "ta"
                ? "திறந்த மாவட்ட சமூகம், அழைப்பு மட்டுமே உள்ள தனிப்பட்ட குழுக்கள் அல்லது கூட்டு சமூகங்கள்."
                : "Move effortlessly between open discovery, invite-only rooms, and cross-community partnerships."}
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                icon: Users,
                badge: lang === "ta" ? "நேரடி" : "Open Network",
                badgeCls: "border-cyan-400/35 bg-cyan-500/15 text-cyan-200",
                title: lang === "ta" ? "பொது சமூகங்கள்" : "Public Communities",
                desc:
                  lang === "ta"
                    ? "தர்மபுரியில் உள்ள அனைத்து உறுப்பினர்களும் பகிரவும், கற்றுக்கொள்ளவும் மற்றும் இணைக்கவும் ஒரே இடம்."
                    : "One open, moderated feed where verified local founders, students, and professionals share updates and opportunities.",
                points:
                  lang === "ta"
                    ? ["இடம் & தொழில் வாரியான தேடல்", "மதிப்பாய்வு செய்யப்பட்ட பதிவுகள்"]
                    : ["Search by location & profession", "Reviewed posts, zero spam"],
              },
              {
                icon: Lock,
                badge: lang === "ta" ? "அழைப்பு மட்டும்" : "Invite-Only",
                badgeCls: "border-dsf-gold/40 bg-dsf-gold/15 text-dsf-gold-light",
                title: lang === "ta" ? "தனிப்பட்ட சமூகங்கள்" : "Private Communities",
                desc:
                  lang === "ta"
                    ? "வாடிக்கையாளர்கள், டீலர்கள், முன்னாள் மாணவர்கள் அல்லது உள் குழுவிற்கு நீங்களே நிர்வகிக்கும் அறை."
                    : "Create your own gated community for clients, dealers, alumni, or local associations with link invites and approval queues.",
                points:
                  lang === "ta"
                    ? ["அழைப்பு இணைப்புகளை உருவாக்குக", "உறுப்பினர் கோரிக்கைகளை ஏற்கவும்"]
                    : ["Share custom invitation links", "Approve or reject join requests"],
              },
              {
                icon: Handshake,
                badge: lang === "ta" ? "கூட்டாண்மை" : "Cross-Group",
                badgeCls: "border-emerald-400/35 bg-emerald-500/15 text-emerald-200",
                title: lang === "ta" ? "கூட்டு சமூகங்கள்" : "Collaborative Communities",
                desc:
                  lang === "ta"
                    ? "இரண்டு தனியார் வணிக சமூகங்களை இணைத்து நிகழ்வுகள் மற்றும் ஒத்துழைப்புகளை நடத்தவும்."
                    : "Bridge two private communities — for instance, a local AgriTech circle with a Food Processing group — with mutual admin approval.",
                points:
                  lang === "ta"
                    ? ["இரண்டு சமூகங்களின் இணைப்பு", "பாதுகாப்பான கூட்டு நிகழ்வுகள்"]
                    : ["Mutual owner approval required", "Shared discovery & partnerships"],
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="flex flex-col rounded-3xl border border-white/15 bg-dsf-indigo/70 p-7 transition hover:border-dsf-gold/40 hover:bg-dsf-indigo"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-dsf-gold-light">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${card.badgeCls}`}>
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-white">{card.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-300">{card.desc}</p>
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-slate-200">
                    {card.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-dsf-cyan" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. LOCATION-BASED & PROFESSIONAL CATEGORIES */}
      <section id="locations" className="scroll-mt-24 bg-dsf-surface py-20 lg:py-24">
        <div className="dsf-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="dsf-kicker">
              {lang === "ta" ? "இடம் & தொழில் மையங்கள்" : "Locations & Categories"}
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-dsf-midnight sm:text-4xl">
              {lang === "ta"
                ? "தர்மபுரியின் ஒவ்வொரு தாலுகாவிற்கும் ஒரு மையம்"
                : "A hub for every town & profession"}
            </h2>
            <p className="mt-3 text-base text-dsf-muted">
              {lang === "ta"
                ? "நீங்கள் வசிக்கும் பகுதி மற்றும் தொழில் துறையைத் தேர்ந்தெடுத்து அருகிலுள்ள தொழில்முனைவோருடன் இணையுங்கள்."
                : "Discover local business circles by Dharmapuri taluk or browse by professional category."}
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DHARMAPURI_HUBS.map((hub) => (
              <Link
                key={hub.name}
                href="/opportunities"
                className="group rounded-2xl border border-dsf-border bg-white p-5 shadow-sm transition hover:border-dsf-gold/60 hover:shadow-card"
              >
                <div className="flex items-center justify-between">
                  <MapPin className="h-4 w-4 text-dsf-gold-dark" />
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                      hub.members === "Upcoming"
                        ? "bg-slate-100 text-slate-600"
                        : "bg-cyan-50 text-cyan-800 border border-cyan-200"
                    }`}
                  >
                    {hub.members}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-dsf-midnight group-hover:text-dsf-blue">
                  {lang === "ta" ? hub.ta : hub.name}
                </h3>
                <p className="mt-1 text-xs text-dsf-muted">{hub.focus}</p>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {PROF_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.label}
                  href="/startups"
                  className="inline-flex items-center gap-2 rounded-full border border-dsf-border bg-white px-4 py-2 text-xs font-semibold text-dsf-midnight shadow-sm transition hover:border-dsf-cyan hover:text-dsf-blue"
                >
                  <Icon className="h-3.5 w-3.5 text-dsf-cyan-dark" />
                  {lang === "ta" ? cat.ta : cat.label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. BUSINESS QR PROFILE (Interactive 3D Flippable Card) */}
      <section id="qr-card" className="scroll-mt-24 bg-dsf-midnight py-20 text-white lg:py-24">
        <div className="dsf-container grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <span className="dsf-kicker-dark">
              <QrCode className="h-3.5 w-3.5 text-dsf-gold" />
              {lang === "ta" ? "வணிக QR சுயவிவரங்கள்" : "Business QR Profiles"}
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {lang === "ta"
                ? "உங்களை அறிமுகப்படுத்தும் நவீன வணிக QR அட்டை"
                : "A digital card that introduces you safely"}
            </h2>
            <p className="text-base leading-relaxed text-slate-300">
              {lang === "ta"
                ? "சந்திப்புகள் மற்றும் கண்காட்சிகளில் உங்கள் QR அட்டையைக் காட்டுங்கள். ஸ்கேன் செய்பவர்கள் உங்கள் அனுமதிக்கப்பட்ட வணிக விவரங்களையும் AI உதவியாளரையும் மட்டுமே பார்ப்பார்கள்."
                : "Share one sleek Business QR profile at meetups, college expos, or client visits. Visitors scan to see your approved overview and send a connection request — without exposing private numbers."}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/auth/register" className="dsf-btn-gold">
                {lang === "ta" ? "எனது QR அட்டையைப் பெறுக" : "Get Your QR Profile"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <FlipQrCard lang={lang} />
          </div>
        </div>
      </section>

      {/* 8. AI BUSINESS ASSISTANT */}
      <section id="assistant" className="scroll-mt-24 border-b border-dsf-border bg-white py-20 lg:py-24">
        <div className="dsf-container grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <AiAssistantPreview lang={lang} />
          </div>

          <div className="space-y-5 lg:col-span-6 order-1 lg:order-2">
            <span className="dsf-kicker">
              <Bot className="h-3.5 w-3.5" />
              {lang === "ta" ? "AI வணிக உதவியாளர்" : "AI Business Assistant"}
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-dsf-midnight sm:text-4xl">
              {lang === "ta"
                ? "நீங்கள் பிஸியாக இருக்கும்போது உதவியாளர் பதிலளிப்பார்"
                : "Answers business questions — never leaks private data"}
            </h2>
            <p className="text-base leading-relaxed text-dsf-muted">
              {lang === "ta"
                ? "உங்கள் சேவைகள், வணிக நேரம் மற்றும் இடம் குறித்த கேள்விகளுக்கு உங்கள் அனுமதிக்கப்பட்ட தகவல்களில் இருந்து மட்டுமே AI பதிலளிக்கும்."
                : "Let prospective clients or collaborators ask about your services, location, and focus areas 24/7. Private phone numbers, emails, and internal notes are strictly off-limits."}
            </p>
            <div className="grid gap-3 sm:grid-cols-2 pt-2">
              <div className="rounded-2xl border border-dsf-border bg-dsf-surface p-4">
                <BadgeCheck className="h-5 w-5 text-dsf-cyan-dark" />
                <div className="mt-2 text-sm font-bold text-dsf-midnight">
                  {lang === "ta" ? "அங்கீகரிக்கப்பட்ட தகவல்கள்" : "Approved Facts Only"}
                </div>
                <p className="mt-1 text-xs text-dsf-muted">
                  {lang === "ta"
                    ? "நீங்கள் சேர்க்கும் பொது விவரங்களையே AI பயன்படுத்தும்."
                    : "You write and approve every fact the assistant can share."}
                </p>
              </div>
              <div className="rounded-2xl border border-dsf-border bg-dsf-surface p-4">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                <div className="mt-2 text-sm font-bold text-dsf-midnight">
                  {lang === "ta" ? "தனியுரிமை தடுப்பு" : "Hard Privacy Guardrail"}
                </div>
                <p className="mt-1 text-xs text-dsf-muted">
                  {lang === "ta"
                    ? "தனிப்பட்ட எண் கேட்டால் நெட்வொர்க் கோரிக்கைக்கு வழிநடத்தும்."
                    : "Refuses phone/email prompts and routes to Network Requests."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. MEMBERSHIP PLANS */}
      <section id="membership" className="scroll-mt-24 bg-dsf-surface py-20 lg:py-24">
        <div className="dsf-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="dsf-kicker">
              {lang === "ta" ? "உறுப்பினர் திட்டங்கள்" : "Membership Plans"}
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-dsf-midnight sm:text-4xl">
              {lang === "ta"
                ? "தெளிவான, நியாயமான உறுப்பினர் திட்டங்கள்"
                : "Simple plans for every stage"}
            </h2>
            <p className="mt-3 text-sm text-dsf-muted">
              {lang === "ta"
                ? "குறிப்பு: இவை செயல்விளக்க (indicative) கட்டண விவரங்கள்; நேரடி கட்டண வசதி இன்னும் இணைக்கப்படவில்லை."
                : "Note: Indicative preview pricing in INR (₹). Live billing is not yet enabled."}
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-3xl p-7 transition ${
                  plan.featured
                    ? "border-2 border-dsf-gold bg-dsf-midnight text-white shadow-2xl"
                    : "border border-dsf-border bg-white text-dsf-midnight shadow-card"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-dsf-gold to-dsf-gold-light px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-dsf-midnight shadow">
                    {lang === "ta" ? "பரிந்துரைக்கப்பட்டது" : "Most Popular"}
                  </span>
                )}
                <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                <p className={`mt-1.5 text-sm ${plan.featured ? "text-slate-300" : "text-dsf-muted"}`}>
                  {plan.desc}
                </p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-extrabold">{plan.price}</span>
                  <span className={`text-xs ${plan.featured ? "text-slate-300" : "text-dsf-muted"}`}>
                    {plan.period}
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-3 border-t border-current/10 pt-5 text-sm">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          plan.featured ? "text-dsf-gold-light" : "text-emerald-600"
                        }`}
                      />
                      <span className={plan.featured ? "text-slate-200" : "text-slate-700"}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.href}
                  className={`mt-7 w-full ${plan.featured ? "dsf-btn-gold" : "dsf-btn-secondary"}`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. ECOSYSTEM PREVIEW (Existing Live/Demo Startups, Opportunities & Events) */}
      <section className="border-t border-dsf-border bg-white py-20">
        <div className="dsf-container">
          {isDemo && (
            <div className="mb-8">
              <DemoNoticeBanner />
            </div>
          )}

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="dsf-kicker">{t.home.startupsLabel}</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-dsf-midnight sm:text-3xl">
                {t.home.startupsTitle}
              </h2>
            </div>
            <Link href="/startups" className="dsf-btn-secondary">
              {t.common.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {startups.slice(0, 3).map((startup) => (
              <Link
                key={startup.id}
                href={`/startups/${startup.slug}`}
                className="dsf-card flex flex-col p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-dsf-midnight">
                    {startup.industry}
                  </span>
                  {startup.is_demo && <span className="dsf-badge-demo">{t.brand.demoBadge}</span>}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-dsf-midnight">
                  {pickLang(lang, startup.name_en, startup.name_ta)}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-dsf-muted">
                  {pickLang(lang, startup.description_en, startup.description_ta)}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-dsf-border pt-3 text-xs text-dsf-muted">
                  <span>{startup.location}</span>
                  <span className="font-semibold text-dsf-blue">{t.common.viewDetails} →</span>
                </div>
              </Link>
            ))}
          </div>

          {events.length > 0 && (
            <div className="mt-14">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h3 className="font-display text-xl font-bold text-dsf-midnight sm:text-2xl">
                  {t.home.eventsTitle}
                </h3>
                <Link href="/events" className="text-sm font-semibold text-dsf-blue hover:underline">
                  {t.common.viewAll} →
                </Link>
              </div>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {events.slice(0, 2).map((ev) => (
                  <Link
                    key={ev.id}
                    href={`/events/${ev.slug}`}
                    className="dsf-card flex flex-col justify-between p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-dsf-cyan-dark font-semibold">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDate(ev.start_at, lang)} • {ev.mode}
                      </div>
                      <h4 className="mt-1.5 font-display text-base font-bold text-dsf-midnight">
                        {pickLang(lang, ev.title_en, ev.title_ta)}
                      </h4>
                      <p className="mt-1 text-xs text-dsf-muted">{pickLang(lang, ev.venue_en, ev.venue_ta)}</p>
                    </div>
                    <span className="mt-3 inline-flex shrink-0 items-center text-xs font-semibold text-dsf-blue sm:mt-0 sm:ml-4">
                      {t.common.registerNow} →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {opportunities.length > 0 && (
            <div className="mt-10 rounded-2xl border border-cyan-100 bg-cyan-50/50 p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="text-sm text-cyan-950">
                <span className="font-bold">{t.home.oppsTitle}:</span>{" "}
                {opportunities.slice(0, 3).map((o) => pickLang(lang, o.title_en, o.title_ta)).join(" • ")}
              </div>
              <Link href="/opportunities" className="text-sm font-semibold text-cyan-900 underline underline-offset-2">
                {t.common.viewAll} →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 11. FAQ ACCORDION */}
      <section id="faq" className="scroll-mt-24 border-t border-dsf-border bg-dsf-surface py-20 lg:py-24">
        <div className="dsf-container max-w-3xl">
          <div className="text-center">
            <span className="dsf-kicker">{lang === "ta" ? "கேள்விகள்" : "FAQ"}</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-dsf-midnight sm:text-4xl">
              {lang === "ta" ? "அடிக்கடி கேட்கப்படும் கேள்விகள்" : "Questions answered"}
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-dsf-border bg-white shadow-sm"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-dsf-midnight transition hover:bg-slate-50"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-dsf-muted transition-transform ${
                        isOpen ? "rotate-180 text-dsf-blue" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-dsf-border px-5 py-4 text-sm leading-relaxed text-slate-600">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. FINAL CTA BAND */}
      <section className="relative overflow-hidden bg-dsf-midnight py-20 text-white">
        <div className="hero-grid-pattern absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-dsf-gold/15 blur-3xl" />
        <div className="dsf-container relative text-center">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {lang === "ta"
              ? "தர்மபுரியின் புதிய தொழில்முனைவோர் சமூகத்தில் இணையத் தயாரா?"
              : "Ready to shape Dharmapuri's business community?"}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-300">
            {lang === "ta"
              ? "மாணவர், நிறுவனர், வணிக உரிமையாளர் அல்லது வழிகாட்டியாக இருந்தாலும் — உங்கள் பயணம் இங்கே தொடங்குகிறது."
              : "Whether you are a founder, small business owner, student, or mentor — build trusted connections with privacy built in."}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/auth/register" className="dsf-btn-gold px-7 py-3.5 text-sm">
              {lang === "ta" ? "இப்போது இணையுங்கள்" : "Join DSF Today"}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="dsf-btn-ghost-dark px-7 py-3.5 text-sm">
              {t.nav.contact}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
