"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { DemoNoticeBanner, PageHero } from "@/components/layout/PageChrome";
import { Badge, Card } from "@/components/ui/primitives";

const STEPS = [
  { num: "01", en: "Apply", ta: "விண்ணப்பித்தல்", descEn: "Submit your startup idea, problem, solution, and optional pitch deck.", descTa: "உங்கள் யோசனை, பிரச்சினை, தீர்வு மற்றும் பிட்ச் டெக்கைச் சமர்ப்பிக்கவும்." },
  { num: "02", en: "Application Review", ta: "விண்ணப்பப் பரிசீலனை", descEn: "Community reviewers read every submission carefully against clarity and feasibility.", descTa: "தெளிவு மற்றும் சாத்தியக்கூறு அடிப்படையில் விண்ணப்பம் பரிசீலிக்கப்படும்." },
  { num: "03", en: "Shortlisting", ta: "தேர்வுப் பட்டியல்", descEn: "Promising teams are invited for a short introductory conversation.", descTa: "தேர்ந்தெடுக்கப்பட்ட அணிகள் அறிமுக உரையாடலுக்கு அழைக்கப்படும்." },
  { num: "04", en: "Mentorship", ta: "வழிகாட்டல்", descEn: "Pair teams with relevant domain mentors and peer learning circles.", descTa: "துறை சார்ந்த வழிகாட்டிகள் மற்றும் சக நிறுவனர் குழுக்களுடன் இணைப்பு." },
  { num: "05", en: "Incubation", ta: "இன்குபேஷன்", descEn: "Structured community sprint focused on validation, MVP, and readiness.", descTa: "சரிபார்ப்பு, MVP மற்றும் தயாரிப்புக்கான கட்டமைக்கப்பட்ட பயிற்சி." },
  { num: "06", en: "Growth & Networking", ta: "வளர்ச்சி & தொடர்பு", descEn: "Demo sharing, ecosystem introductions, and official scheme awareness.", descTa: "அறிமுகம், தொடர்புகள் மற்றும் அரசு திட்ட விழிப்புணர்வு." },
];

const STATUSES = ["Pending", "Under Review", "Shortlisted", "Accepted", "Rejected"];

export default function IncubationPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";

  return (
    <div className="bg-dsc-cream">
      <PageHero
        badge={isTa ? "இன்குபேஷன்" : "Startup Incubation"}
        title={isTa ? "6-படி இன்குபேஷன் செயல்முறை" : "From Idea to Growth — 6-Step Workflow"}
        subtitle={
          isTa
            ? "சமூக வழிகாட்டுதலுடன் கூடிய சுயாதீன இன்குபேஷன் மாதிரி. (அதிகாரப்பூர்வமாக அங்கீகரிக்கப்பட்ட அரசு இன்குபேட்டர் அல்ல.)"
            : "Our community-led incubation concept. Note: Dharmapuri Startup Club is an independent initiative, not an officially accredited incubator."
        }
      >
        <Link href="/apply" className="dsc-btn-accent">
          {isTa ? "இப்போது விண்ணப்பிக்கவும்" : "Submit Startup Application"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>
      <DemoNoticeBanner />

      <section className="dsc-container py-14 space-y-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <Card key={s.num} className="relative overflow-hidden">
              <span className="font-display text-4xl font-extrabold text-dsc-forest/15">{s.num}</span>
              <h2 className="mt-2 font-display text-xl font-bold text-dsc-forest">
                {isTa ? `படி ${s.num} — ${s.ta}` : `Step ${Number(s.num)} — ${s.en}`}
              </h2>
              <p className="mt-2 text-sm text-dsc-muted">{isTa ? s.descTa : s.descEn}</p>
            </Card>
          ))}
        </div>

        <Card className="p-8">
          <h2 className="font-display text-2xl font-bold text-dsc-forest">
            {isTa ? "விண்ணப்ப நிலை மாதிரிகள்" : "Application Status Examples"}
          </h2>
          <p className="mt-2 text-sm text-dsc-muted">
            {isTa ? "விண்ணப்பதாரர்கள் தங்கள் டாஷ்போர்டில் கீழ்க்கண்ட நிலைகளைக் கண்காணிக்கலாம்:" : "Applicants can track transparent review stages inside their dashboard:"}
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {STATUSES.map((st) => (
              <Badge
                key={st}
                tone={st === "Accepted" ? "forest" : st === "Shortlisted" ? "sage" : st === "Rejected" ? "neutral" : "orange"}
                className="px-3.5 py-1 text-xs"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> {st}
              </Badge>
            ))}
          </div>
          <div className="mt-7">
            <Link href="/apply" className="dsc-btn-primary">
              {isTa ? "விண்ணப்பப் படிவத்திற்குச் செல்க" : "Go to Startup Application Form"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Card>
      </section>
    </div>
  );
}
