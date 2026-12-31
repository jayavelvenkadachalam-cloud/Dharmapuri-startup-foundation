"use client";

import Link from "next/link";
import { Compass, Heart, Lightbulb, ShieldCheck, Target, Users } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { PageHero } from "@/components/layout/PageChrome";
import { Badge, Card } from "@/components/ui/primitives";

export default function AboutPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";

  const values = [
    { icon: Users, title: isTa ? "சமூகம்" : "Community", desc: isTa ? "ஒருவருக்கொருவர் உதவி வளரும் திறந்த தொழில்முனைவுச் சமூகம்." : "A supportive, peer-driven network where founders help each other grow." },
    { icon: Heart, title: isTa ? "உள்ளடக்கம்" : "Inclusion", desc: isTa ? "பெண்கள், கிராமப்புறப் புதுமையாளர்கள் மற்றும் மாற்றுத்திறனாளிகளுக்குச் சம வாய்ப்பு." : "Active inclusion of women entrepreneurs, rural innovators, and persons with disabilities." },
    { icon: Compass, title: isTa ? "ஒத்துழைப்பு" : "Collaboration", desc: isTa ? "கல்வி நிறுவனங்கள், வழிகாட்டிகள் மற்றும் உள்ளூர் வணிகங்களுடன் இணைந்து செயல்படுதல்." : "Partnering openly with institutions, professionals, and ecosystem supporters." },
    { icon: Lightbulb, title: isTa ? "புதுமை" : "Innovation", desc: isTa ? "உள்ளூர் பிரச்சினைகளுக்கான நடைமுறை மற்றும் நீடித்த தீர்வுகளை ஊக்குவித்தல்." : "Championing practical, sustainable solutions rooted in regional needs." },
  ];

  return (
    <div className="bg-dsc-cream">
      <PageHero
        badge={isTa ? "எங்களைப் பற்றி" : "About Us"}
        title={isTa ? "தர்மபுரி ஸ்டார்ட்அப் கிளப்" : "About Dharmapuri Startup Club"}
        subtitle={
          isTa
            ? "தர்மபுரியில் உள்ள ஒவ்வொரு தொழில்முனைவோர் ஆர்வலருக்கும் அதிகாரமளிக்கும் சுயாதீன சமூக முயற்சி."
            : "An independent community initiative designed to connect local talent to resources, mentorship, and each other."
        }
      />

      <section className="dsc-container py-16 space-y-14">
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="p-8">
            <Target className="h-8 w-8 text-dsc-forest" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl font-bold text-dsc-forest">{isTa ? "தொலைநோக்கு (Vision)" : "Vision"}</h2>
            <p className="mt-3 text-base leading-relaxed text-dsc-ink">
              “{isTa
                ? "ஒவ்வொரு தொழில்முனைவோர் ஆர்வலருக்கும் அதிகாரமளிக்கும், தர்மபுரியில் செழிப்பாகவும் அனைவரையும் உள்ளடக்கியதாகவும் விளங்கும் புதுமைச் சூழலமைப்பு."
                : "A thriving, inclusive innovation ecosystem in Dharmapuri that empowers every aspiring entrepreneur."}”
            </p>
          </Card>
          <Card className="p-8">
            <Compass className="h-8 w-8 text-dsc-orange" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl font-bold text-dsc-forest">{isTa ? "நோக்கம் (Mission)" : "Mission"}</h2>
            <p className="mt-3 text-base leading-relaxed text-dsc-ink">
              “{isTa
                ? "உள்ளூர் திறமையாளர்களை வளங்களுடனும் ஒருவருக்கொருவருடனும் இணைப்பது."
                : "Connect local talent to resources and each other."}”
            </p>
          </Card>
        </div>

        <div>
          <Badge tone="sage">{isTa ? "அடிப்படை மதிப்புகள்" : "Core Values"}</Badge>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-dsc-forest">
            {isTa ? "எங்களை வழிநடத்தும் கொள்கைகள்" : "What guides Dharmapuri Startup Club"}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <Card key={v.title}>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-dsc-sage text-dsc-forest">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-dsc-forest">{v.title}</h3>
                  <p className="mt-2 text-sm text-dsc-muted">{v.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-orange-200 bg-dsc-orange-soft p-8">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-dsc-orange" aria-hidden="true" />
            <div>
              <h2 className="font-display text-xl font-bold text-orange-950">
                {isTa ? "சுயாதீன முயற்சி அறிவிப்பு" : "Independent Initiative Disclaimer"}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-orange-950/90">
                {isTa
                  ? "தர்மபுரி ஸ்டார்ட்அப் கிளப் ஒரு சுயாதீன சமூக முயற்சியாகும். இது அரசு அமைப்போ, அரசு சார்ந்த நிறுவனமோ அல்லது அதிகாரப்பூர்வமாக அங்கீகரிக்கப்பட்ட இன்குபேட்டரோ அல்ல. உறுதிப்படுத்தப்படாத கூட்டாண்மைகளையோ புள்ளிவிவரங்களையோ நாங்கள் வெளியிடுவதில்லை."
                  : "Dharmapuri Startup Club is an independent community initiative. It is NOT a government organization, government-affiliated body, or officially accredited incubator. All demo entries are clearly labelled until replaced with verified client information."}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/join" className="dsc-btn-primary">{isTa ? "சமூகத்தில் இணையுங்கள்" : "Join the Community"}</Link>
                <Link href="/contact" className="dsc-btn-secondary">{isTa ? "தொடர்பு கொள்க" : "Contact Us"}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
