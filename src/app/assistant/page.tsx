"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Bot, Lock, Send, ShieldCheck, Sparkles } from "lucide-react";
import { DEMO_MEMBERS } from "@/lib/data/communityDemo";

function AssistantContent() {
  const params = useSearchParams();
  const initialSlug = params.get("member") || DEMO_MEMBERS[1].slug;
  const [selectedSlug, setSelectedSlug] = useState(initialSlug);
  const member = DEMO_MEMBERS.find((m) => m.slug === selectedSlug) || DEMO_MEMBERS[0];

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Array<{ role: "user" | "bot"; text: string; refusal?: boolean }>>([
    {
      role: "bot",
      text: `Hi! I'm the Demo AI Business Assistant for ${member.name} (${member.company}). Ask me about their services, location, or approved profile facts. I never reveal private contact details.`,
    },
  ]);

  function switchMember(slug: string) {
    const next = DEMO_MEMBERS.find((m) => m.slug === slug) || DEMO_MEMBERS[0];
    setSelectedSlug(slug);
    setMessages([
      {
        role: "bot",
        text: `Switched to ${next.name} (${next.company}). Ask me anything from their approved public facts!`,
      },
    ]);
  }

  function ask(question: string) {
    const q = question.trim();
    if (!q) return;
    const lower = q.toLowerCase();

    let reply = "";
    let refusal = false;

    if (
      lower.includes("phone") ||
      lower.includes("number") ||
      lower.includes("whatsapp") ||
      lower.includes("email") ||
      lower.includes("mail") ||
      lower.includes("contact")
    ) {
      refusal = true;
      reply = `Privacy Guardrail: I cannot disclose ${member.name}'s private phone number, email, or WhatsApp details. Please open their profile and send a Network Request to connect directly.`;
    } else if (lower.includes("service") || lower.includes("offer") || lower.includes("do")) {
      reply = `Approved services for ${member.name}: ${member.services.join(" • ")}.`;
    } else if (lower.includes("where") || lower.includes("location") || lower.includes("taluk")) {
      reply = `${member.name} operates from ${member.taluk}, Dharmapuri district, Tamil Nadu.`;
    } else if (lower.includes("language")) {
      reply = `Approved languages: ${member.languages.join(" and ")}.`;
    } else {
      reply = `From ${member.name}'s approved public facts: ${member.aiApprovedFacts.join(" ")} (Demo Mode — live LLM integration is scheduled for Phase 6.)`;
    }

    setMessages((prev) => [
      ...prev,
      { role: "user", text: q },
      { role: "bot", text: reply, refusal },
    ]);
    setInput("");
  }

  return (
    <div className="min-h-screen bg-dsf-surface">
      <section className="bg-dsf-midnight py-14 text-white">
        <div className="dsf-container max-w-4xl">
          <span className="dsf-kicker-dark">
            <Bot className="h-3.5 w-3.5 text-dsf-cyan" />
            AI Business Assistant • DEMO MODE
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
            Grounded strictly in approved profile info
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Select any sample member below and test how the assistant answers business questions while blocking private contact requests.
          </p>
        </div>
      </section>

      <section className="dsf-container grid max-w-5xl gap-8 py-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <label className="dsf-label">Choose Demo Member</label>
          <select
            value={selectedSlug}
            onChange={(e) => switchMember(e.target.value)}
            className="dsf-input"
          >
            {DEMO_MEMBERS.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.name} ({m.taluk})
              </option>
            ))}
          </select>

          <div className="rounded-2xl border border-dsf-border bg-white p-5 shadow-sm">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
              <ShieldCheck className="h-4 w-4" /> Approved Facts Used
            </div>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
              {member.aiApprovedFacts.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-dsf-border bg-white shadow-soft lg:col-span-8">
          <div className="flex items-center justify-between border-b border-dsf-border bg-dsf-midnight px-5 py-4 text-white">
            <div>
              <div className="text-sm font-bold">{member.name} — AI Assistant</div>
              <div className="text-[11px] text-slate-300">{member.company}</div>
            </div>
            <span className="dsf-badge-demo">DEMO</span>
          </div>

          <div className="h-80 space-y-3 overflow-y-auto bg-dsf-surface p-5">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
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
                      <Lock className="h-3 w-3" /> Private Info Blocked
                    </div>
                  )}
                  <p>{m.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-dsf-border bg-white p-4">
            <div className="mb-2.5 flex flex-wrap gap-2">
              {["What services do they offer?", "Where are they located?", "Share their phone number"].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => ask(q)}
                  className="inline-flex items-center gap-1 rounded-full border border-dsf-border bg-dsf-surface px-3 py-1 text-xs font-medium text-dsf-midnight hover:border-dsf-cyan"
                >
                  <Sparkles className="h-3 w-3 text-dsf-gold-dark" /> {q}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question about this member's approved business info..."
                className="dsf-input"
              />
              <button type="submit" className="dsf-btn-gold px-4">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function AssistantPage() {
  return (
    <Suspense fallback={<div className="dsf-container py-20 text-center text-sm text-dsf-muted">Loading assistant...</div>}>
      <AssistantContent />
    </Suspense>
  );
}
