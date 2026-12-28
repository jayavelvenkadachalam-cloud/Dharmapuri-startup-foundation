"use client";

import { useLanguage } from "@/lib/i18n/context";
import { PageHero } from "@/components/layout/PageChrome";

export default function PrivacyPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  return (
    <div>
      <PageHero
        title={isTa ? "தனியுரிமைக் கொள்கை" : "Privacy Policy"}
        subtitle={isTa ? "தர்மபுரி ஸ்டார்ட்அப் அறக்கட்டளை (DSF) பயனர் தரவை எவ்வாறு பாதுகாக்கிறது." : "How Dharmapuri Startup Foundation (DSF) handles submitted information."}
      />
      <section className="dsf-container max-w-3xl py-12 space-y-5 text-sm leading-7 text-slate-700">
        <p>
          {isTa
            ? "[திருத்தக்கூடிய கொள்கை வார்ப்புரு] கணக்குப் பதிவு, ஸ்டார்ட்அப் சமர்ப்பிப்பு, நிகழ்வுப் பதிவு மற்றும் விசாரணைப் படிவங்களின் மூலம் நீங்கள் வழங்கும் தகவல்களை மட்டுமே DSF சேகரிக்கிறது."
            : "[Editable Legal Template] DSF collects only the information you voluntarily submit through account registration, startup profiles, event registrations, mentorship requests, and contact enquiries."}
        </p>
        <p>
          {isTa
            ? "தனியார் பயனர் தரவுகள் Row Level Security (RLS) மற்றும் பாதுகாப்பான அங்கீகாரம் மூலம் பாதுகாக்கப்படுகின்றன. உங்கள் தரவை மூன்றாம் தரப்பினருக்கு விற்பனை செய்ய மாட்டோம்."
            : "Private user data is protected using Supabase authentication, server-side authorization, and PostgreSQL Row Level Security (RLS). We do not sell personal information to third parties."}
        </p>
      </section>
    </div>
  );
}
