"use client";

import Link from "next/link";
import { Accessibility, ArrowRight, Globe, Heart, Sprout } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { PageHero } from "@/components/layout/PageChrome";
import { Card } from "@/components/ui/primitives";

export default function InclusiveInnovationPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";

  return (
    <div className="bg-dsc-cream">
      <PageHero
        badge={isTa ? "உள்ளடக்கிய புதுமை" : "Inclusive Innovation"}
        title={isTa ? "அனைவருக்கும் சமமான தொழில்முனைவு" : "Innovation Without Barriers"}
        subtitle={
          isTa
            ? "கிராமப்புறப் புதுமையாளர்கள் மற்றும் மாற்றுத்திறனாளிகள் எளிதாகப் பங்கேற்கும் வகையில் உருவாக்கப்பட்ட அணுகல்தன்மை கொண்ட தளம்."
            : "Committed to welcoming rural innovators, first-generation builders, and persons with disabilities across Dharmapuri district."
        }
      >
        <Link href="/accessibility" className="dsc-btn-accent">
          {isTa ? "அணுகல்தன்மை அறிக்கை" : "Accessibility Statement"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="dsc-container py-14">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { icon: Sprout, title: isTa ? "கிராமப்புற புதுமையாளர்கள்" : "Rural Innovators", desc: isTa ? "வேளாண்மை, கைவினை மற்றும் உள்ளூர் சேவைகள் சார்ந்த கிராமப்புற முயற்சிகளுக்குத் தகவல் ஆதரவு." : "Highlighting grassroots problem-solvers building practical products and rural enterprises." },
            { icon: Accessibility, title: isTa ? "மாற்றுத்திறனாளிகளுக்கான ஆதரவு" : "Persons with Disabilities", desc: isTa ? "WCAG 2.1 AA அணுகல்தன்மை இலக்குடன் கீபோர்டு மற்றும் ஸ்க்ரீன்-ரீடர் நட்பு இணையதளம்." : "Designed for keyboard navigation, clear contrast, and screen-reader compatibility alongside official support links." },
            { icon: Globe, title: isTa ? "தமிழ் & ஆங்கில அணுகல்" : "Language Inclusion", desc: isTa ? "ஆங்கிலத் தடை இல்லாமல் அனைவரும் கற்கத் தமிழ் மொழியில் முக்கியத் தகவல்கள்." : "Bilingual English and Tamil experience so language is never a barrier to entrepreneurship." },
            { icon: Heart, title: isTa ? "உதவித் தொழில்நுட்பம்" : "Assistive & Social Innovation", desc: isTa ? "சமூகத் தாக்கம் ஏற்படுத்தும் மற்றும் உதவித் தொழில்நுட்ப யோசனைகளை வரவேற்கிறோம்." : "Encouraging founders building accessible products, tools, and inclusive services." },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-dsc-sage text-dsc-forest">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-dsc-forest">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-dsc-muted">{item.desc}</p>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
