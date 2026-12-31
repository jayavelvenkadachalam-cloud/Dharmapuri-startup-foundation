"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { OFFICIAL_RESOURCES } from "@/lib/data/club-demo";
import { PageHero } from "@/components/layout/PageChrome";
import { ResourceCard } from "@/components/ui/cards";

const CATEGORIES = [
  "All",
  "Funding",
  "Government Schemes",
  "Incubators",
  "Startup Programs",
  "MSME Support",
  "Innovation",
  "Women Entrepreneurs",
  "Accessibility",
];

export default function ResourcesPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OFFICIAL_RESOURCES.filter((r) => {
      if (category !== "All" && r.category !== category) return false;
      if (!q) return true;
      return (
        r.titleEn.toLowerCase().includes(q) ||
        r.titleTa.toLowerCase().includes(q) ||
        r.descEn.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="bg-dsc-cream">
      <PageHero
        badge={isTa ? "வளங்கள் & திட்டங்கள்" : "Resources & Schemes"}
        title={isTa ? "தேடக்கூடிய ஸ்டார்ட்அப் வளப் பட்டியல்" : "Startup Resources & Official Schemes"}
        subtitle={
          isTa
            ? "அரசு திட்டங்கள், நிதி வழிகள், இன்குபேட்டர்கள் மற்றும் ஆதரவு மையங்களுக்கான அதிகாரப்பூர்வ இணைப்புகள்."
            : "Search curated official portals for government schemes, funding, MSME support, women entrepreneurs, and accessibility."
        }
      />

      <section className="dsc-container py-12 space-y-8">
        <div className="space-y-4 rounded-2xl border border-dsc-border bg-white p-5 shadow-card">
          <div className="relative max-w-xl">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search resources"
              placeholder={isTa ? "திட்டம் அல்லது வளம் தேடுக..." : "Search schemes, portals, or categories..."}
              className="dsc-input pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  category === cat
                    ? "bg-dsc-forest text-white"
                    : "bg-dsc-cream text-dsc-forest border border-dsc-border hover:bg-dsc-sage"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((res) => (
            <ResourceCard key={res.id} resource={res} lang={lang} />
          ))}
        </div>
      </section>
    </div>
  );
}
