"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function RegisterPage() {
  const { lang, t } = useLanguage();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState<"en" | "ta">(lang);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const configured = isSupabaseConfigured();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    const supabase = createClient();
    if (!supabase) {
      setError(t.auth.supabaseWarning);
      return;
    }
    setLoading(true);
    const { error: authErr } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName, preferred_language: preferredLanguage },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    setLoading(false);
    if (authErr) {
      setError(authErr.message);
      return;
    }
    setMessage(
      lang === "ta"
        ? "கணக்கு உருவாக்கப்பட்டது! உறுதிப்படுத்தல் இணைப்பிற்கு உங்கள் மின்னஞ்சலைச் சரிபார்க்கவும்."
        : "Account created! Please check your email to confirm your account."
    );
  }

  return (
    <div className="dsf-container flex min-h-[70vh] items-center justify-center py-12">
      <div className="w-full max-w-md rounded-3xl border border-dsf-border bg-white p-8 shadow-card">
        <h1 className="font-display text-2xl font-extrabold text-dsf-navy">{t.auth.registerTitle}</h1>
        <p className="mt-1.5 text-sm text-dsf-muted">{t.auth.registerSubtitle}</p>

        {!configured && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{t.auth.supabaseWarning}</span>
          </div>
        )}
        {error && <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900">{error}</div>}
        {message && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="dsf-label">{t.auth.fullName}</label>
            <input required value={fullName} onChange={(e) => setFullName(e.target.value)} className="dsf-input" />
          </div>
          <div>
            <label className="dsf-label">{t.auth.email}</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="dsf-input" />
          </div>
          <div>
            <label className="dsf-label">{t.auth.password}</label>
            <input type="password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} className="dsf-input" />
          </div>
          <div>
            <label className="dsf-label">{t.auth.preferredLang}</label>
            <select value={preferredLanguage} onChange={(e) => setPreferredLanguage(e.target.value as "en" | "ta")} className="dsf-input">
              <option value="en">English</option>
              <option value="ta">தமிழ் (Tamil)</option>
            </select>
          </div>
          <button type="submit" disabled={loading} className="dsf-btn-primary w-full">
            {loading ? t.common.loading : t.auth.signUpBtn}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-dsf-muted">
          {t.auth.haveAccount}{" "}
          <Link href="/auth/login" className="font-semibold text-dsf-blue hover:underline">
            {t.nav.login}
          </Link>
        </p>
      </div>
    </div>
  );
}
