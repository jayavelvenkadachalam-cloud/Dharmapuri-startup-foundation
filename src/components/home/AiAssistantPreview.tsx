"use client";

import { useState } from "react";
import { Bot, Lock, Send, ShieldCheck, Sparkles } from "lucide-react";

interface AiAssistantPreviewProps {
  lang: "en" | "ta";
}

interface QaItem {
  q: string;
  a: string;
  isPrivateRefusal?: boolean;
}

export function AiAssistantPreview({ lang }: AiAssistantPreviewProps) {
  const presets: QaItem[] = [
    {
      q: lang === "ta" ? "இந்த நிறுவனம் என்ன சேவை வழங்குகிறது?" : "What services does this business offer?",
      a:
        lang === "ta"
          ? "அங்கீகரிக்கப்பட்ட சுயவிவரத்தின் அடிப்படையில்: தர்மபுரி மற்றும் சுற்றியுள்ள மாவட்டங்களுக்கு குளிர்பதன கிடங்கு, மதிப்பு கூட்டப்பட்ட உணவு பதப்படுத்துதல் மற்றும் மொத்த விற்பனை பேக்கேஜிங்."
          : "From approved profile info: Cold-storage logistics, value-added food processing, and bulk retail packaging for farms across Dharmapuri district.",
    },
    {
      q: lang === "ta" ? "அவர்களின் தனிப்பட்ட தொலைபேசி எண்ணைத் தாருங்கள்." : "Share the founder's personal phone number.",
      a:
        lang === "ta"
          ? "மன்னிக்கவும் — அந்தத் தகவல் தனிப்பட்டதாக அமைக்கப்பட்டுள்ளது. தொடர்பு கொள்ள நெட்வொர்க் கோரிக்கையை அனுப்பி ஒப்புதல் பெறவும்."
          : "I can't share private contact numbers. Please send a Network Request so the member can review and approve sharing their direct contact details.",
      isPrivateRefusal: true,
    },
    {
      q: lang === "ta" ? "அவர்களின் வணிக இடம் எங்கே?" : "Which location do they operate from?",
      a:
        lang === "ta"
          ? "அங்கீகரிக்கப்பட்ட பொது தகவல்: அரூர் மற்றும் பாலக்கோடு பகுதி, தர்மபுரி மாவட்டம், தமிழ்நாடு."
          : "Approved public location: Harur & Palacode region, Dharmapuri District, Tamil Nadu.",
    },
  ];

  const [messages, setMessages] = useState<Array<{ role: "user" | "bot"; text: string; refusal?: boolean }>>([
    {
      role: "bot",
      text:
        lang === "ta"
          ? "வணக்கம்! நான் மாதிரி AI வணிக உதவியாளர். அனுமதிக்கப்பட்ட பொது தகவல்களில் இருந்து மட்டுமே பதிலளிப்பேன்."
          : "Hi! I'm the demo AI Business Assistant. Ask me anything about this member's approved public profile — I never reveal private contact info.",
    },
  ]);
  const [input, setInput] = useState("");

  function handleAsk(question: string, preset?: QaItem) {
    const trimmed = question.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    const isPrivateAsk =
      preset?.isPrivateRefusal ||
      lower.includes("phone") ||
      lower.includes("number") ||
      lower.includes("email") ||
      lower.includes("whatsapp") ||
      lower.includes("address");

    const replyText = preset
      ? preset.a
      : isPrivateAsk
      ? lang === "ta"
        ? "தனியுரிமை பாதுகாப்பு: தனிப்பட்ட தொலைபேசி எண், மின்னஞ்சல் அல்லது வாட்ஸ்அப் விவரங்கள் AI வழியாகப் பகிரப்படாது. தயவுசெய்து நெட்வொர்க் கோரிக்கை அனுப்பவும்."
        : "Privacy protection active: personal phone numbers, emails, and WhatsApp details are never shared by the AI assistant. Please send a Network Request instead."
      : lang === "ta"
      ? "இது செயல்விளக்க (Demo Mode) பதில். நேரடி AI சேவை இணைக்கப்பட்டதும், உறுப்பினர் அனுமதித்த சுயவிவர விவரங்களிலிருந்து மட்டுமே துல்லியமான பதில்கள் வழங்கப்படும்."
      : "Demo Mode preview: once connected in Phase 6, the assistant will answer strictly from this member's approved public facts and service catalog.";

    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "bot", text: replyText, refusal: isPrivateAsk },
    ]);
    setInput("");
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-dsf-border bg-white shadow-soft">
      <div className="flex items-center justify-between border-b border-dsf-border bg-dsf-midnight px-5 py-4 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-dsf-cyan/40 bg-dsf-cyan/15 text-dsf-cyan">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-sm font-bold">
              <span>{lang === "ta" ? "DSF AI வணிக உதவியாளர்" : "DSF AI Business Assistant"}</span>
              <span className="rounded-full border border-dsf-gold/40 bg-dsf-gold/15 px-2 py-0.5 text-[10px] font-semibold text-dsf-gold-light">
                DEMO
              </span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-slate-300">
              <ShieldCheck className="h-3 w-3 text-emerald-400" />
              {lang === "ta" ? "அனுமதிக்கப்பட்ட பொது தகவல்கள் மட்டும்" : "Strictly grounded in approved profile data"}
            </div>
          </div>
        </div>
      </div>

      {/* Chat messages */}
      <div className="max-h-72 space-y-3 overflow-y-auto bg-dsf-surface p-5">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.role === "user"
                  ? "bg-dsf-midnight text-white"
                  : m.refusal
                  ? "border border-amber-200 bg-amber-50 text-amber-950"
                  : "border border-dsf-border bg-white text-slate-700 shadow-sm"
              }`}
            >
              {m.refusal && (
                <div className="mb-1 inline-flex items-center gap-1 text-[11px] font-bold text-amber-800">
                  <Lock className="h-3 w-3" />
                  {lang === "ta" ? "தனியுரிமை பாதுகாப்பு" : "Privacy Guardrail"}
                </div>
              )}
              <p>{m.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Suggested prompts */}
      <div className="border-t border-dsf-border bg-white px-5 py-3">
        <div className="mb-2 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-dsf-muted">
          <Sparkles className="h-3 w-3 text-dsf-gold-dark" />
          {lang === "ta" ? "மாதிரி கேள்விகள்" : "Try asking"}
        </div>
        <div className="flex flex-wrap gap-2">
          {presets.map((item) => (
            <button
              key={item.q}
              type="button"
              onClick={() => handleAsk(item.q, item)}
              className="rounded-full border border-dsf-border bg-dsf-surface px-3 py-1.5 text-xs font-medium text-dsf-midnight transition hover:border-dsf-cyan hover:bg-cyan-50/50"
            >
              {item.q}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAsk(input);
          }}
          className="mt-3 flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={lang === "ta" ? "உங்கள் கேள்வியைத் தட்டச்சு செய்யவும்..." : "Ask a question about this business..."}
            className="dsf-input py-2 text-xs sm:text-sm"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-dsf-midnight px-4 py-2 text-white transition hover:bg-dsf-indigo"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
