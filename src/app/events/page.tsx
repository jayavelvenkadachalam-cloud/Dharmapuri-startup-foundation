"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { CLUB_DEMO_EVENTS, type ClubDemoEvent } from "@/lib/data/club-demo";
import { DemoNoticeBanner, PageHero } from "@/components/layout/PageChrome";
import { EventCard } from "@/components/ui/cards";
import { Modal } from "@/components/ui/Modal";

export default function EventsPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  const [selected, setSelected] = useState<ClubDemoEvent | null>(null);
  const [registered, setRegistered] = useState(false);

  return (
    <div className="bg-dsc-cream">
      <PageHero
        badge={isTa ? "நிகழ்வுகள்" : "Events"}
        title={isTa ? "நிகழ்வுகள் & சந்திப்புகள்" : "Discover Events & Workshops"}
        subtitle={
          isTa
            ? "ஸ்டார்ட்அப் பிட்ச் இரவுகள், பட்டறைகள் மற்றும் சமூகச் சந்திப்புகள். அனைத்தும் மாதிரி (DEMO) நிகழ்வுகளாகும்."
            : "Preview how community pitch nights, workshops, and meetups appear. All listed events are clearly marked sample/demo items."
        }
      />
      <DemoNoticeBanner />
      <section className="dsc-container py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CLUB_DEMO_EVENTS.map((ev) => (
            <EventCard
              key={ev.id}
              event={ev}
              lang={lang}
              onRegister={(item) => {
                setSelected(item);
                setRegistered(false);
              }}
            />
          ))}
        </div>
      </section>

      <Modal
        open={Boolean(selected)}
        title={selected ? (isTa ? selected.titleTa : selected.titleEn) : ""}
        onClose={() => setSelected(null)}
      >
        {registered ? (
          <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {isTa
                ? "மாதிரி பதிவு வெற்றிகரமாகப் பெறப்பட்டது! உண்மையான நிகழ்வுத் தேதிகள் அறிவிக்கப்பட்டதும் மின்னஞ்சல் மூலம் தெரிவிக்கப்படும்."
                : "Demo registration recorded! Once real event dates are confirmed, live registrations will store in PostgreSQL/Supabase."}
            </span>
          </div>
        ) : (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setRegistered(true);
            }}
          >
            <div><label className="dsc-label">{isTa ? "முழுப் பெயர்" : "Full Name"}</label><input required className="dsc-input" /></div>
            <div><label className="dsc-label">{isTa ? "மின்னஞ்சல்" : "Email Address"}</label><input type="email" required className="dsc-input" /></div>
            <div><label className="dsc-label">{isTa ? "தொலைபேசி (விருப்பம்)" : "Phone (Optional)"}</label><input className="dsc-input" /></div>
            <div>
              <label className="dsc-label">{isTa ? "பங்கேற்பு வகை" : "Participant Role"}</label>
              <select className="dsc-input">
                <option>Entrepreneur / Founder</option>
                <option>Student</option>
                <option>Mentor / Professional</option>
                <option>Volunteer / Partner</option>
              </select>
            </div>
            <button type="submit" className="dsc-btn-primary w-full">
              {isTa ? "பதிவை உறுதிப்படுத்துக (டெமோ)" : "Confirm Registration (Demo)"}
            </button>
          </form>
        )}
      </Modal>
    </div>
  );
}
