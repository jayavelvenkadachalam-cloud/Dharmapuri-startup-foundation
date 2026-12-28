"use client";

import { useState, useRef } from "react";
import { RotateCw, ShieldCheck, Sparkles, MapPin } from "lucide-react";

interface FlipQrCardProps {
  lang: "en" | "ta";
  name?: string;
  role?: string;
  location?: string;
  slug?: string;
  badgeText?: string;
}

export function FlipQrCard({
  lang,
  name = "Priya Narayanan",
  role,
  location = "Harur, Dharmapuri",
  slug = "priya-narayanan",
  badgeText,
}: FlipQrCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });
  const sceneRef = useRef<HTMLDivElement>(null);

  const displayRole =
    role || (lang === "ta" ? "உணவுப் பதப்படுத்துதல் & ஏற்றுமதி" : "Food Processing & Exports");
  const displayBadge =
    badgeText || (lang === "ta" ? "நிறுவன உறுப்பினர் (மாதிரி)" : "Founding Member Card (Sample)");

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch" || !sceneRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = sceneRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    setTilt({
      ry: (x - 0.5) * 20,
      rx: (0.5 - y) * 14,
      mx: (flipped ? 1 - x : x) * 100,
      my: y * 100,
    });
  }

  function handlePointerLeave() {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  }

  return (
    <div className="flex flex-col items-center">
      <div
        ref={sceneRef}
        role="button"
        tabIndex={0}
        onClick={() => setFlipped((v) => !v)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped((v) => !v);
          }
        }}
        aria-label="Flip business QR card preview"
        className="perspective-1000 h-[240px] w-full max-w-[400px] cursor-pointer focus:outline-none sm:h-[258px]"
      >
        <div
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`,
          }}
          className="preserve-3d relative h-full w-full transition-transform duration-500 ease-out"
        >
          {/* FRONT */}
          <div className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-dsf-gold/50 bg-gradient-to-br from-[#1C3560] via-[#0B1A33] to-[#061024] p-6 text-white shadow-2xl">
            <div
              className="pointer-events-none absolute inset-0 opacity-40 transition-opacity"
              style={{
                background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(246, 213, 142, 0.35), transparent 55%)`,
              }}
            />
            <div className="relative flex items-start justify-between">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-dsf-gold-light">
                  DSF .hub • Dharmapuri
                </div>
                <div className="mt-0.5 text-[11px] text-slate-300">{displayBadge}</div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-dsf-gold/40 bg-dsf-gold/15 px-2.5 py-0.5 text-[10px] font-semibold text-dsf-gold-light">
                <Sparkles className="h-3 w-3" />
                QR
              </span>
            </div>

            <div className="relative">
              <div className="font-display text-2xl font-bold tracking-tight text-white">
                {name}
              </div>
              <div className="mt-0.5 text-sm text-dsf-gold-light">{displayRole}</div>
            </div>

            <div className="relative flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-dsf-cyan" />
                {location}
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                {lang === "ta" ? "தனியுரிமை பாதுகாப்பு" : "Privacy-Gated"}
              </span>
            </div>
          </div>

          {/* BACK */}
          <div className="backface-hidden rotate-y-180 absolute inset-0 flex items-center justify-between gap-5 overflow-hidden rounded-3xl border border-dsf-gold/50 bg-gradient-to-br from-dsf-gold-light via-[#EBD08A] to-dsf-gold p-6 text-dsf-midnight shadow-2xl">
            <div className="space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-widest text-dsf-midnight/75">
                {lang === "ta" ? "ஸ்கேன் செய்க" : "Scan to Connect"}
              </div>
              <div className="font-display text-lg font-extrabold leading-tight">
                {lang === "ta" ? "பாதுகாப்பான வணிக சுயவிவரம்" : "Approved Public Profile"}
              </div>
              <p className="text-xs leading-relaxed text-dsf-midnight/80">
                {lang === "ta"
                  ? "சேவைகள், இடம் மற்றும் AI உதவியாளரை மட்டுமே காண்பிக்கும். தனிப்பட்ட எண் மறைக்கப்படும்."
                  : "Opens business overview & AI Q&A. Private phone/email remain hidden until approved."}
              </p>
              <div className="inline-flex items-center gap-1 rounded-full bg-dsf-midnight/10 px-2.5 py-1 text-[10px] font-bold">
                /qr/{slug}
              </div>
            </div>

            <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl bg-white p-2.5 shadow-md">
              <svg viewBox="0 0 100 100" className="h-full w-full text-dsf-midnight" fill="currentColor" aria-hidden="true">
                <rect x="4" y="4" width="28" height="28" rx="4" />
                <rect x="10" y="10" width="16" height="16" fill="white" rx="2" />
                <rect x="14" y="14" width="8" height="8" rx="1" />
                <rect x="68" y="4" width="28" height="28" rx="4" />
                <rect x="74" y="10" width="16" height="16" fill="white" rx="2" />
                <rect x="78" y="14" width="8" height="8" rx="1" />
                <rect x="4" y="68" width="28" height="28" rx="4" />
                <rect x="10" y="74" width="16" height="16" fill="white" rx="2" />
                <rect x="14" y="78" width="8" height="8" rx="1" />
                <rect x="40" y="8" width="8" height="8" />
                <rect x="52" y="16" width="8" height="8" />
                <rect x="40" y="28" width="12" height="8" />
                <rect x="8" y="42" width="12" height="8" />
                <rect x="28" y="42" width="10" height="10" />
                <rect x="44" y="44" width="12" height="12" rx="2" fill="#0EA5E9" />
                <rect x="62" y="42" width="10" height="8" />
                <rect x="80" y="42" width="12" height="12" />
                <rect x="42" y="64" width="8" height="12" />
                <rect x="56" y="62" width="10" height="10" />
                <rect x="72" y="62" width="8" height="8" />
                <rect x="86" y="66" width="8" height="12" />
                <rect x="42" y="84" width="14" height="8" />
                <rect x="64" y="80" width="12" height="12" />
                <rect x="82" y="84" width="10" height="8" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((v) => !v)}
        className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
      >
        <RotateCw className={`h-3.5 w-3.5 transition-transform duration-500 ${flipped ? "rotate-180" : ""}`} />
        {flipped
          ? lang === "ta"
            ? "முன்பக்கத்தைப் பார்க்க"
            : "Flip to Front"
          : lang === "ta"
          ? "QR பின்பக்கத்தைப் பார்க்க"
          : "Tap to Flip Card & See QR"}
      </button>
    </div>
  );
}
