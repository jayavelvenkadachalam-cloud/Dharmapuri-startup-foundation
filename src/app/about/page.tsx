"use client";

import Link from "next/link";
import { CheckCircle2, Compass, HeartHandshake, Target } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { PageHero } from "@/components/layout/PageChrome";

export default function AboutPage() {
  const { lang, t } = useLanguage();
  const isTa = lang === "ta";

  return (
    <div>
      <PageHero
        badge={t.brand.newInitiative}
        title={isTa ? "தர்மபுரி ஸ்டார்ட்அப் அறக்கட்டளை பற்றி" : "About Dharmapuri Startup Foundation"}
        subtitle={
          isTa
            ? "தர்மபுரி மாவட்டத்தில் தொழில்முனைவு, புதுமை மற்றும் திறன் மேம்பாட்டை ஊக்குவிப்பதற்காகத் தொடங்கப்பட்டுள்ள புதிய, வெளிப்படையான சமூக முயற்சி."
            : "A new, transparent community initiative dedicated to encouraging entrepreneurship, innovation, and startup learning across Dharmapuri district."
        }
      />

      <section className="dsf-container py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="dsf-card p-8">
            <Target className="h-8 w-8 text-dsf-blue" />
            <h2 className="mt-4 font-display text-2xl font-bold text-dsf-navy">
              {isTa ? "எங்கள் நோக்கம்" : "Our Mission"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-dsf-muted">
              {isTa
                ? "மாணவர்கள், தொழில்முனைவோர் ஆர்வலர்கள், உள்ளூர் வணிகர்கள் மற்றும் வழிகாட்டிகளை ஒரே தளத்தில் இணைத்து, யோசனைகளை நடைமுறைத் தொழில்களாக மாற்றத் தேவையான அடிப்படை அறிவையும் தொடர்புகளையும் பகிர்வதே எங்கள் நோக்கம்."
                : "To bring students, aspiring founders, local businesses, and mentors together on one accessible bilingual platform—sharing foundational startup knowledge, showcasing genuine ventures, and highlighting local opportunities for independent exploration."}
            </p>
          </div>
          <div className="dsf-card p-8">
            <Compass className="h-8 w-8 text-dsf-cyan-dark" />
            <h2 className="mt-4 font-display text-2xl font-bold text-dsf-navy">
              {isTa ? "எங்கள் வெளிப்படைத்தன்மை" : "Our Commitment to Accuracy"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-dsf-muted">
              {isTa
                ? "DSF ஒரு புதிய முயற்சி. அரசு அங்கீகாரங்கள், முதலீட்டாளர்கள், நிதி உறுதிமொழிகள் அல்லது கடந்த கால நிகழ்வுகள் குறித்து நாங்கள் எந்தவொரு தவறான தகவலையும் வெளியிடுவதில்லை. சரிபார்க்கப்பட்ட தகவல்கள் மட்டுமே அதிகாரப்பூர்வமாகப் புதுப்பிக்கப்படும்."
                : "DSF is a new initiative. We do not claim fabricated government approvals, investors, funding commitments, official partnerships, or historical statistics. All sample items are clearly labelled as DEMO DATA until replaced with verified records."}
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-dsf-border bg-dsf-surface p-8 sm:p-10">
          <HeartHandshake className="h-8 w-8 text-dsf-orange-dark" />
          <h2 className="mt-4 font-display text-2xl font-bold text-dsf-navy">
            {isTa ? "யார் இணையலாம்?" : "Who This Platform Serves"}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(isTa
              ? [
                  "கல்லூரி மாணவர்கள் & பட்டதாரிகள்",
                  "தொழில்முனைவோர் ஆர்வலர்கள்",
                  "தொடக்க நிலை ஸ்டார்ட்அப் நிறுவனர்கள்",
                  "பணியாளர்கள் & வழிகாட்டிகள்",
                  "உள்ளூர் வணிகர்கள் & உற்பத்தியாளர்கள்",
                  "கிராமப்புற புதுமையாளர்கள்",
                ]
              : [
                  "Students & Recent Graduates",
                  "Aspiring Entrepreneurs",
                  "Early-Stage Startup Founders",
                  "Working Professionals & Mentors",
                  "Local Businesses & Processors",
                  "Rural & Social Innovators",
                ]
            ).map((group) => (
              <div key={group} className="flex items-center gap-2.5 rounded-xl bg-white p-4 border border-dsf-border text-sm font-medium text-dsf-navy">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-dsf-blue" />
                <span>{group}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="dsf-btn-primary">
              {t.nav.contact}
            </Link>
            <Link href="/ecosystem" className="dsf-btn-secondary">
              {t.nav.ecosystem}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
