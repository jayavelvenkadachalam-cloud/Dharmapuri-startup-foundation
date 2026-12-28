"use client";

import Link from "next/link";
import { Building2, GraduationCap, Landmark, Lightbulb, Users, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { PageHero } from "@/components/layout/PageChrome";

export default function EcosystemPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";

  const nodes = [
    {
      icon: Lightbulb,
      title: isTa ? "புதுமையாளர்கள் & நிறுவனர்கள்" : "Founders & Builders",
      desc: isTa
        ? "தர்மபுரி மற்றும் சுற்றியுள்ள பகுதிகளில் புதிய தயாரிப்புகள் மற்றும் சேவைகளை உருவாக்கும் அணிகள்."
        : "Teams and individuals exploring problems and building products or services rooted in the region.",
      href: "/startups",
    },
    {
      icon: GraduationCap,
      title: isTa ? "கல்வி நிறுவனங்கள்" : "Colleges & Student Clubs",
      desc: isTa
        ? "எதிர்காலப் பட்டறைகள் மற்றும் திறன் மேம்பாட்டிற்காக இணைய விரும்பும் கல்லூரிகள் (உறுதிப்படுத்தப்பட்ட கூட்டாண்மைகள் இன்னும் அறிவிக்கப்படவில்லை)."
        : "Institutions interested in collaborating on workshops and student entrepreneurship (no official partnerships claimed yet).",
      href: "/contact?type=partnership",
    },
    {
      icon: Users,
      title: isTa ? "வழிகாட்டிகள் & வல்லுநர்கள்" : "Mentors & Professionals",
      desc: isTa
        ? "தங்கள் அனுபவத்தைப் பகிர்ந்து புதிய நிறுவனர்களுக்கு உதவ விரும்பும் தன்னார்வ வல்லுநர்கள்."
        : "Practitioners willing to volunteer time for product, marketing, finance, and domain guidance.",
      href: "/mentors",
    },
    {
      icon: Building2,
      title: isTa ? "உள்ளூர் வணிகங்கள் & MSME" : "Local Businesses & MSMEs",
      desc: isTa
        ? "புதிய தொழில்நுட்பங்களை ஏற்றுக்கொண்டு ஒத்துழைக்க விரும்பும் உள்ளூர் நிறுவனங்கள்."
        : "Established regional enterprises open to pilot projects, feedback, and supplier discovery.",
      href: "/opportunities",
    },
    {
      icon: Landmark,
      title: isTa ? "அறிவு & நிதி வழிகள்" : "Knowledge & Funding Pathways",
      desc: isTa
        ? "அதிகாரப்பூர்வ பொதுத் திட்டங்கள் மற்றும் கற்றல் வளங்களை நடுநிலையாக அறிந்துகொள்ளும் இடம்."
        : "Neutral reference guides to research public schemes, grants, and credit pathways independently.",
      href: "/funding",
    },
  ];

  return (
    <div>
      <PageHero
        badge={isTa ? "சமூகக் கட்டமைப்பு" : "Ecosystem Map"}
        title={isTa ? "தர்மபுரி ஸ்டார்ட்அப் சூழலமைப்பு" : "The Dharmapuri Startup Ecosystem"}
        subtitle={
          isTa
            ? "மாணவர்கள், நிறுவனர்கள், வழிகாட்டிகள் மற்றும் உள்ளூர் வணிகர்களை இணைக்கும் DSF-இன் திறந்த கட்டமைப்பு."
            : "How DSF aims to connect builders, mentors, learning communities, and regional businesses—starting honestly from day one."
        }
      />

      <section className="dsf-container py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {nodes.map((node) => {
            const Icon = node.icon;
            return (
              <Link key={node.title} href={node.href} className="dsf-card p-6 flex flex-col">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-dsf-blue/10 text-dsf-blue">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-display text-xl font-bold text-dsf-navy">{node.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-dsf-muted">{node.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-dsf-blue">
                  {isTa ? "ஆராய்க" : "Explore"} <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
