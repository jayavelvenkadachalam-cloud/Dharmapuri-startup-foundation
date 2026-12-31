"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Search } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { CLUB_DEMO_MENTORS, type DemoMentor } from "@/lib/data/club-demo";
import { DemoNoticeBanner, PageHero } from "@/components/layout/PageChrome";
import { MentorCard } from "@/components/ui/cards";
import { Modal } from "@/components/ui/Modal";
import { Badge, Card } from "@/components/ui/primitives";

export default function MentorshipPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  const [industry, setIndustry] = useState("all");
  const [location, setLocation] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<DemoMentor | null>(null);
  const [sent, setSent] = useState(false);

  const industries = Array.from(new Set(CLUB_DEMO_MENTORS.map((m) => m.industry)));
  const locations = Array.from(new Set(CLUB_DEMO_MENTORS.map((m) => m.location)));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CLUB_DEMO_MENTORS.filter((m) => {
      if (industry !== "all" && m.industry !== industry) return false;
      if (location !== "all" && m.location !== location) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.industry.toLowerCase().includes(q) ||
        m.expertise.some((e) => e.toLowerCase().includes(q))
      );
    });
  }, [industry, location, query]);

  return (
    <div className="bg-dsc-cream">
      <PageHero
        badge={isTa ? "வழிகாட்டல்" : "Mentorship"}
        title={isTa ? "வழிகாட்டி பட்டியல் & பொருத்தம்" : "Mentor Directory"}
        subtitle={
          isTa
            ? "துறை, நிபுணத்துவம் மற்றும் இருப்பிடம் அடிப்படையில் வழிகாட்டிகளை ஆராயுங்கள். இங்கே உள்ளவை மாதிரி சுயவிவரங்கள் மட்டுமே."
            : "Explore how startup-to-mentor matching works across industry, expertise, and location. Real mentor profiles will be listed only after verification and consent."
        }
      />
      <DemoNoticeBanner />

      <section className="dsc-container py-12 space-y-10">
        <div className="grid gap-4 rounded-2xl border border-dsc-border bg-white p-4 shadow-card md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={isTa ? "நிபுணத்துவம் தேடுக" : "Search mentors by expertise or industry"}
              placeholder={isTa ? "நிபுணத்துவம், துறை அல்லது பெயர்..." : "Search by expertise, industry, or name..."}
              className="dsc-input pl-10"
            />
          </div>
          <div className="md:col-span-3">
            <select aria-label="Filter by industry" value={industry} onChange={(e) => setIndustry(e.target.value)} className="dsc-input">
              <option value="all">{isTa ? "அனைத்துத் துறைகள்" : "All Industries"}</option>
              {industries.map((i) => <option key={i} value={i}>{i}</option>)}
            </select>
          </div>
          <div className="md:col-span-3">
            <select aria-label="Filter by location" value={location} onChange={(e) => setLocation(e.target.value)} className="dsc-input">
              <option value="all">{isTa ? "அனைத்து இடங்கள்" : "All Locations"}</option>
              {locations.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {filtered.map((m) => (
            <MentorCard
              key={m.id}
              mentor={m}
              lang={lang}
              onConnect={(mentor) => {
                setSelected(mentor);
                setSent(false);
              }}
            />
          ))}
        </div>

        <Card className="p-8">
          <Badge tone="sage">{isTa ? "வழிகாட்டிப் பொருத்தக் கருத்தாக்கம்" : "Matching Concept"}</Badge>
          <h2 className="mt-3 font-display text-2xl font-bold text-dsc-forest">
            {isTa ? "ஸ்டார்ட்அப்–வழிகாட்டி இணைப்பு எவ்வாறு செயல்படும்?" : "How Startup-to-Mentor Matching Works"}
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3 text-sm text-dsc-muted">
            <div className="rounded-xl bg-dsc-cream p-4"><strong className="text-dsc-forest">1. Share your stage & goal:</strong> Describe the specific challenge you want feedback on.</div>
            <div className="rounded-xl bg-dsc-cream p-4"><strong className="text-dsc-forest">2. Filter & request:</strong> Choose a relevant domain mentor once live profiles are onboarded.</div>
            <div className="rounded-xl bg-dsc-cream p-4"><strong className="text-dsc-forest">3. Connect safely:</strong> Mutual confirmation protects everyone&apos;s time and privacy.</div>
          </div>
        </Card>
      </section>

      <Modal
        open={Boolean(selected)}
        title={selected ? `Connect with ${selected.name} (Demo)` : ""}
        onClose={() => setSelected(null)}
      >
        {sent ? (
          <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Demo request recorded locally. Connect Supabase to enable live mentorship matching.</span>
          </div>
        ) : (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div><label className="dsc-label">Your Name</label><input required className="dsc-input" /></div>
            <div><label className="dsc-label">Email</label><input type="email" required className="dsc-input" /></div>
            <div><label className="dsc-label">Topic / Question</label><textarea rows={3} required className="dsc-input" /></div>
            <button type="submit" className="dsc-btn-primary w-full">Send Request (Demo)</button>
          </form>
        )}
      </Modal>
    </div>
  );
}
