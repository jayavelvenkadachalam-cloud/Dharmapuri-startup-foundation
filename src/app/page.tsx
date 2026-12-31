"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Compass,
  Heart,
  MapPin,
  Network,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { CLUB_DEMO_EVENTS, CLUB_PROGRAMS, OFFICIAL_RESOURCES } from "@/lib/data/club-demo";
import { DemoNoticeBanner } from "@/components/layout/PageChrome";
import { Badge, Card } from "@/components/ui/primitives";
import { ProgramCard, ResourceCard, TestimonialCard } from "@/components/ui/cards";
import { Reveal } from "@/components/ui/Reveal";

export default function HomePage() {
  const { lang, t } = useLanguage();
  const isTa = lang === "ta";

  return (
    <div className="bg-dsc-cream">
      {/* HERO */}
      <section className="relative overflow-hidden bg-dsc-forest text-white">
        <div className="hero-dot-pattern absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -top-28 right-0 h-[440px] w-[440px] rounded-full bg-dsc-orange/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 left-0 h-[360px] w-[360px] rounded-full bg-emerald-400/15 blur-3xl" />

        <div className="dsc-container relative grid items-center gap-8 py-10 sm:gap-12 sm:py-16 lg:grid-cols-12 lg:py-24">
          <div className="space-y-4 sm:space-y-6 lg:col-span-7 animate-fade-up">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-orange-300/35 bg-orange-500/15 px-3 py-1.5 text-[11px] font-semibold leading-snug tracking-wide text-orange-100 sm:px-4 sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-orange-300" aria-hidden="true" />
              <span>{t.brand.newInitiative}</span>
            </span>
            <h1 className="font-display text-[30px] font-extrabold leading-[1.18] tracking-tight sm:text-5xl lg:text-[56px]">
              {t.home.heroTitle}
            </h1>
            <p className="max-w-2xl text-[15px] leading-relaxed text-emerald-50/90 sm:text-lg">
              {t.home.heroSubtitle}
            </p>
            <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:gap-3 sm:pt-2">
              <Link href="/join" className="dsc-btn-accent w-full px-6 py-3 text-sm sm:w-auto sm:py-3.5">
                {t.home.ctaPrimary}
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/programs"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 sm:w-auto sm:py-3.5"
              >
                {t.home.ctaSecondary}
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-emerald-100/90 sm:gap-x-6 sm:pt-2">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 shrink-0 text-orange-300" aria-hidden="true" />
                {isTa ? "தர்மபுரி, தமிழ்நாடு" : "Dharmapuri, Tamil Nadu"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                {isTa ? "தமிழ் & ஆங்கிலம் இருமொழி" : "Bilingual: English & Tamil"}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="dsc-glass rounded-2xl border border-white/15 p-3 shadow-lift sm:rounded-3xl sm:p-4">
              <div className="overflow-hidden rounded-xl bg-dsc-forest-deep sm:rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80"
                  alt="Entrepreneurs and students collaborating together on startup ideas"
                  className="aspect-[16/10] w-full object-cover sm:aspect-auto sm:h-72"
                />
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2.5 text-xs sm:mt-4 sm:grid-cols-2 sm:gap-3">
                <div className="rounded-xl border border-white/10 bg-dsc-forest-deep/70 p-3 sm:rounded-2xl sm:p-3.5">
                  <div className="font-semibold text-orange-300">{isTa ? "உள்ளடக்கிய சமூகம்" : "Inclusive Focus"}</div>
                  <div className="mt-1 leading-relaxed text-emerald-100/85">
                    {isTa ? "பெண்கள், கிராமப்புற & மாற்றுத்திறனாளி புதுமையாளர்கள்" : "Women, Rural & Accessible Innovation"}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-dsc-forest-deep/70 p-3 sm:rounded-2xl sm:p-3.5">
                  <div className="font-semibold text-emerald-200">{isTa ? "திறந்த அணுகல்" : "Open Platform"}</div>
                  <div className="mt-1 leading-relaxed text-emerald-100/85">
                    {isTa ? "வழிகாட்டல், நிகழ்வுகள் & அரசு திட்டத் தகவல்கள்" : "Mentorship, Events & Official Schemes"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DemoNoticeBanner />

      {/* ABOUT + WHY DHARMAPURI */}
      <section className="dsc-container py-12 sm:py-18 lg:py-20">
        <Reveal variant="up">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            <Badge tone="sage">{isTa ? "கிளப் பற்றி" : "About the Club"}</Badge>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-dsc-forest sm:text-4xl">
              {isTa ? "தர்மபுரிக்கான சுயாதீன தொழில்முனைவோர் சமூகம்" : "An independent community built for Dharmapuri's builders"}
            </h2>
            <p className="text-base leading-relaxed text-dsc-muted">
              {isTa
                ? "தர்மபுரி ஸ்டார்ட்அப் கிளப் என்பது தொழில்முனைவோர், மாணவர்கள், வழிகாட்டிகள் மற்றும் உள்ளூர் வணிகர்களை இணைக்கத் திட்டமிடப்பட்டுள்ள சமூக முயற்சியாகும். இது அரசு அமைப்போ அதிகாரப்பூர்வ இன்குபேட்டரோ அல்ல."
                : "Dharmapuri Startup Club is a planned community platform connecting aspiring founders, mentors, investors, educational institutions, and support organizations. We are an independent community initiative—not a government agency or accredited incubator."}
            </p>
            <Link href="/about" className="inline-flex items-center gap-1.5 text-sm font-semibold text-dsc-forest hover:text-dsc-orange">
              {t.common.learnMore} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {t.home.pillars.map((p) => (
              <Card key={p.title} className="p-5">
                <h3 className="font-display text-lg font-bold text-dsc-forest">{p.title}</h3>
                <p className="mt-1.5 text-sm text-dsc-muted">{p.desc}</p>
              </Card>
            ))}
          </div>
        </div>
        </Reveal>
      </section>

      {/* WHY DHARMAPURI */}
      <section className="border-y border-dsc-border bg-white py-16 sm:py-20">
        <div className="dsc-container">
          <div className="max-w-2xl">
            <Badge tone="orange">{isTa ? "ஏன் தர்மபுரி?" : "Why Dharmapuri?"}</Badge>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-dsc-forest sm:text-4xl">
              {isTa ? "வளரும் திறன் & உள்ளூர் வாய்ப்புகள்" : "Untapped talent meets real local problems"}
            </h2>
            <p className="mt-3 text-sm text-dsc-muted sm:text-base">
              {isTa
                ? "மாணவர்கள், வேளாண் சார்ந்த வணிகங்கள், சிறு தொழில்கள் மற்றும் கிராமப்புறப் புதுமையாளர்களுக்குத் தகுந்த வழிகாட்டலும் தொடர்புகளும் கிடைத்தால் பெரிய மாற்றத்தை உருவாக்கலாம்."
                : "Across Dharmapuri district, students, agri-entrepreneurs, MSMEs, and rural innovators have strong potential to solve practical regional challenges when connected to mentorship and trustworthy resources."}
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Compass,
                title: isTa ? "வேளாண் & உணவுப் பதப்படுத்தல்" : "Agri & Food Value Chains",
                desc: isTa ? "உள்ளூர் விளைபொருட்களுக்கான மதிப்புக் கூட்டுதல், பேக்கேஜிங் மற்றும் தொழில்நுட்பத் தீர்வுகளை ஆராயும் வாய்ப்பு." : "Opportunities to explore processing, traceability, packaging, and direct-to-market innovations.",
              },
              {
                icon: Network,
                title: isTa ? "இளைய திறன் & டிஜிட்டல் சேவைகள்" : "Youth Talent & Digital Ventures",
                desc: isTa ? "கல்லூரிப் பட்டதாரிகள் மற்றும் மென்பொருள் வல்லுநர்களை உள்ளூர் வணிக டிஜிட்டல்மயமாக்கலுடன் இணைத்தல்." : "Encouraging software, Tamil-first tools, and remote-capable service startups from local graduates.",
              },
              {
                icon: Heart,
                title: isTa ? "உள்ளடக்கிய வளர்ச்சி" : "Inclusive Entrepreneurship",
                desc: isTa ? "பெண்கள், கிராமப்புறப் புதுமையாளர்கள் மற்றும் மாற்றுத்திறனாளிகளுக்குச் சம அணுகல் உருவாக்குதல்." : "Ensuring women founders, rural builders, and persons with disabilities have equitable access.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title}>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-dsc-sage text-dsc-forest">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-dsc-forest">{item.title}</h3>
                  <p className="mt-2 text-sm text-dsc-muted">{item.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="dsc-container py-16 sm:py-20">
        <Reveal variant="up">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <Badge tone="sage">{t.nav.programs}</Badge>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-dsc-forest sm:text-4xl">
                {t.home.industriesTitle}
              </h2>
              <p className="mt-2 text-sm text-dsc-muted">{t.home.industriesSubtitle}</p>
            </div>
            <Link href="/programs" className="dsc-btn-secondary shrink-0">
              {t.common.viewAll} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CLUB_PROGRAMS.map((program, idx) => (
            <Reveal key={program.id} variant="up" delay={idx * 60}>
              <ProgramCard program={program} lang={lang} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="border-y border-dsc-border bg-white py-16 sm:py-20">
        <div className="dsc-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Badge tone="orange">{t.home.eventsLabel}</Badge>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-dsc-forest">{t.home.eventsTitle}</h2>
              <p className="mt-2 text-sm text-dsc-muted">{t.home.eventsSubtitle}</p>
            </div>
            <Link href="/events" className="dsc-btn-secondary shrink-0">{t.common.viewAll}</Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {CLUB_DEMO_EVENTS.map((ev) => (
              <Link key={ev.id} href="/events" className="dsc-card overflow-hidden flex flex-col">
                <div className="relative h-40 bg-dsc-sage">
                  <img src={ev.image} alt={isTa ? ev.titleTa : ev.titleEn} loading="lazy" className="h-full w-full object-cover" />
                  <Badge tone="orange" className="absolute left-3 top-3">SAMPLE / DEMO</Badge>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-dsc-orange">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" /> {ev.date}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-dsc-forest">{isTa ? ev.titleTa : ev.titleEn}</h3>
                  <p className="mt-2 text-sm text-dsc-muted flex-1">{isTa ? ev.descTa : ev.descEn}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FOCUS HIGHLIGHTS: COMMUNITY, MENTORSHIP, WOMEN, INCLUSIVE */}
      <section className="dsc-container py-16 sm:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              icon: Users,
              badge: isTa ? "சமூகம்" : "Startup Community",
              title: isTa ? "உறுப்பினர் பட்டியல் & விவாதங்கள்" : "Connect, share & find co-founders",
              desc: isTa ? "நிறுவனர்கள், மென்பொருள் வல்லுநர்கள் மற்றும் மாணவர்களுடன் பாதுகாப்பான சமூகத் தொடர்பு." : "Explore a members-only concept for discussions, networking, and co-founder requests.",
              href: "/community",
            },
            {
              icon: BookOpen,
              badge: isTa ? "வழிகாட்டல்" : "Mentorship",
              title: isTa ? "துறை சார்ந்த வழிகாட்டல் பொருத்தம்" : "Learn from experienced practitioners",
              desc: isTa ? "தொழில் மற்றும் நிபுணத்துவ அடிப்படையில் வழிகாட்டிகளை வடிகட்டி இணைந்திடுங்கள் (மாதிரி சுயவிவரங்கள்)." : "Filter demo mentor profiles by industry, expertise, experience, and location.",
              href: "/mentorship",
            },
            {
              icon: Sparkles,
              badge: isTa ? "பெண் தொழில்முனைவோர்" : "Women Entrepreneurs",
              title: isTa ? "பெண் தலைமையிலான முயற்சிகளுக்கு ஆதரவு" : "Championing women-led ventures",
              desc: isTa ? "சுய உதவிக்குழுக்கள், மாணவிகள் மற்றும் பெண் நிறுவனர்களுக்கான சிறப்புத் திட்டத் தகவல்கள்." : "Supportive circles, visibility, and official scheme guides for women founders.",
              href: "/women-entrepreneurs",
            },
            {
              icon: Heart,
              badge: isTa ? "உள்ளடக்கிய புதுமை" : "Inclusive Innovation",
              title: isTa ? "அனைவருக்கும் சம வாய்ப்பு" : "Rural & disability-inclusive entrepreneurship",
              desc: isTa ? "அணுகல்தன்மை கொண்ட தளம் மற்றும் மாற்றுத்திறனாளிகளுக்கான ஆதரவு வழிகள்." : "Designed for WCAG 2.1 AA accessibility with Tamil support and inclusive pathways.",
              href: "/inclusive-innovation",
            },
          ].map((box) => {
            const Icon = box.icon;
            return (
              <Link key={box.href} href={box.href} className="dsc-card p-7 flex flex-col">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-dsc-forest text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <Badge tone="sage">{box.badge}</Badge>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-dsc-forest">{box.title}</h3>
                <p className="mt-2 flex-1 text-sm text-dsc-muted">{box.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-dsc-orange">
                  {t.common.learnMore} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* RESOURCES */}
      <section className="border-y border-dsc-border bg-white py-16 sm:py-20">
        <div className="dsc-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Badge tone="sage">{t.home.oppsLabel}</Badge>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-dsc-forest">{t.home.oppsTitle}</h2>
              <p className="mt-2 text-sm text-dsc-muted">{t.home.oppsSubtitle}</p>
            </div>
            <Link href="/resources" className="dsc-btn-secondary shrink-0">{t.common.viewAll}</Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {OFFICIAL_RESOURCES.slice(0, 3).map((res) => (
              <ResourceCard key={res.id} resource={res} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS & PARTNERS (HONEST PLACEHOLDERS) */}
      <section className="dsc-container py-16 sm:py-20 space-y-16">
        <div>
          <Badge tone="orange">{isTa ? "கருத்துகள்" : "Testimonials"}</Badge>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-dsc-forest">
            {isTa ? "சமூகத்தின் குரல்கள் (விரைவில்)" : "Community Stories (Coming Soon)"}
          </h2>
          <p className="mt-2 text-sm text-dsc-muted">
            {isTa ? "உண்மையான உறுப்பினர்களின் ஒப்புதலுடன் கூடிய அனுபவங்கள் இங்கே வெளியிடப்படும்." : "We do not fabricate testimonials. Verified founder feedback will appear here after community programs begin."}
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <TestimonialCard quote={isTa ? "உறுப்பினர் அனுபவம் விரைவில் சேர்க்கப்படும்." : "Verified founder testimonial will be updated here."} label="[To be updated] — Community Member" />
            <TestimonialCard quote={isTa ? "வழிகாட்டி கருத்து விரைவில் சேர்க்கப்படும்." : "Verified mentor story will be updated here."} label="[To be updated] — Ecosystem Mentor" />
            <TestimonialCard quote={isTa ? "பங்குதாரர் கருத்து விரைவில் சேர்க்கப்படும்." : "Verified community collaborator note will be updated here."} label="[To be updated] — Institutional Collaborator" />
          </div>
        </div>

        <div className="rounded-3xl border border-dsc-border bg-white p-8 text-center">
          <Badge tone="sage">{isTa ? "பங்குதாரர்கள்" : "Partners"}</Badge>
          <h2 className="mt-3 font-display text-2xl font-bold text-dsc-forest">
            {isTa ? "கூட்டாண்மை வாய்ப்புகள் திறந்துள்ளன" : "Partners & Supporters — Coming Soon"}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-dsc-muted">
            {isTa
              ? "உறுதிப்படுத்தப்பட்ட கூட்டாண்மைகள் இன்னும் அறிவிக்கப்படவில்லை. கல்வி நிறுவனங்கள், வழிகாட்டிகள் மற்றும் ஆதரவு அமைப்புகளை இணைய அழைக்கிறோம்."
              : "No official partnerships are claimed yet. Placeholder slots below are reserved for verified collaborators once confirmed."}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="rounded-xl border border-dashed border-dsc-border bg-dsc-cream py-6 text-xs font-semibold text-dsc-muted">
                Partner Slot {n} — To be updated
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="dsc-container pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-dsc-forest px-6 py-12 text-white shadow-soft sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-dsc-orange/30 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {t.home.ctaBandTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-emerald-50/90">
              {t.home.ctaBandSubtitle}
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-3">
              <Link href="/join" className="dsc-btn-accent w-full sm:w-auto">
                {t.home.ctaBandBtn1} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/apply"
                className="inline-flex w-full items-center justify-center rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20 sm:w-auto"
              >
                {t.home.ctaBandBtn2}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
