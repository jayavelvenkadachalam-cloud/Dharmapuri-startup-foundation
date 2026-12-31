"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { PageHero } from "@/components/layout/PageChrome";
import { Badge, Card } from "@/components/ui/primitives";

export default function WomenEntrepreneursPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";

  return (
    <div className="bg-dsc-cream">
      <PageHero
        badge={isTa ? "பெண் தொழில்முனைவோர்" : "Women Entrepreneurs"}
        title={isTa ? "பெண் நிறுவனர்களை வலுப்படுத்துவோம்" : "Empowering Women Entrepreneurs in Dharmapuri"}
        subtitle={
          isTa
            ? "பெண் தொழில்முனைவோர், மாணவிகள் மற்றும் சுய உதவிக்குழுத் தலைவர்கள் இணைந்து கற்கவும் வளரவும் உருவாக்கப்பட்ட சிறப்புத் தளம்."
            : "A supportive community space helping women founders, students, and micro-entrepreneurs access mentorship, peer circles, and official scheme guides."
        }
      >
        <Link href="/join" className="dsc-btn-accent">
          {isTa ? "சமூகத்தில் இணையுங்கள்" : "Join Women Founders Circle"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="dsc-container py-14 space-y-10">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: isTa ? "பாதுகாப்பான கற்றல் வட்டங்கள்" : "Peer Learning Circles",
              desc: isTa ? "வணிகத் திட்டமிடல், விலை நிர்ணயம் மற்றும் டிஜிட்டல் விற்பனை குறித்து அனுபவங்களைப் பகிரும் சந்திப்புகள்." : "Supportive circles focused on pricing, customer discovery, branding, and digital growth.",
            },
            {
              title: isTa ? "திட்ட விழிப்புணர்வு வழிகாட்டிகள்" : "Official Scheme Guides",
              desc: isTa ? "Stand-Up India மற்றும் பிற அதிகாரப்பூர்வ ஆதரவுத் திட்டங்களின் தகவல்களுக்கான நடுநிலை இணைப்புகள்." : "Curated links to official resources such as Stand-Up India, Udyam MSME, and StartupTN.",
            },
            {
              title: isTa ? "வழிகாட்டல் & தொடர்புகள்" : "Mentorship & Visibility",
              desc: isTa ? "தமிழ் மற்றும் ஆங்கிலத்தில் வழிகாட்டல் மற்றும் உள்ளூர் விற்பனை வாய்ப்புகள் குறித்த அறிமுகம்." : "Bilingual mentorship concept and visibility for emerging women-led ideas in Dharmapuri.",
            },
          ].map((item) => (
            <Card key={item.title}>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-dsc-orange-soft text-dsc-orange">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-dsc-forest">{item.title}</h2>
              <p className="mt-2 text-sm text-dsc-muted">{item.desc}</p>
            </Card>
          ))}
        </div>

        <Card className="p-8">
          <Badge tone="sage">{isTa ? "யார் இணையலாம்?" : "Who Can Join"}</Badge>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 text-sm text-dsc-ink">
            {(isTa
              ? ["கல்லூரி மாணவிகள்", "வீட்டிலிருந்து தொழில் தொடங்க விரும்புவோர்", "சுய உதவிக்குழு உறுப்பினர்கள்", "தொடக்க நிலை பெண் ஸ்டார்ட்அப் நிறுவனர்கள்"]
              : ["College students exploring ideas", "Home-based & digital micro-entrepreneurs", "Self-Help Group (SHG) leaders", "Early-stage women startup founders"]
            ).map((g) => (
              <li key={g} className="flex items-center gap-2 rounded-xl bg-dsc-cream p-3.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-dsc-forest" aria-hidden="true" />
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </div>
  );
}
