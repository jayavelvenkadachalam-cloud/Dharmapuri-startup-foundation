"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const { lang, t } = useLanguage();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const supabase = createClient();
    if (!supabase) {
      setError(t.auth.supabaseWarning);
      return;
    }
    setLoading(true);
    const { error: authErr } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    });
    setLoading(false);
    if (authErr) setError(authErr.message);
    else setDone(true);
  }

  return (
    <div className="dsf-container flex min-h-[70vh] items-center justify-center py-12">
      <div className="w-full max-w-md rounded-3xl border border-dsf-border bg-white p-8 shadow-card">
        <h1 className="font-display text-2xl font-extrabold text-dsf-navy">{t.auth.forgotTitle}</h1>
        <p className="mt-1.5 text-sm text-dsf-muted">{t.auth.forgotSubtitle}</p>
        {error && <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900">{error}</div>}
        {done ? (
          <div className="mt-6 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{lang === "ta" ? "மீட்டமைப்பு இணைப்பு அனுப்பப்பட்டுள்ளது." : "Password reset link sent. Please check your inbox."}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div><label className="dsf-label">{t.auth.email}</label><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="dsf-input" /></div>
            <button type="submit" disabled={loading} className="dsf-btn-primary w-full">{loading ? t.common.loading : t.auth.sendResetBtn}</button>
          </form>
        )}
        <p className="mt-6 text-center text-sm"><Link href="/auth/login" className="font-semibold text-dsf-blue hover:underline">{t.nav.login}</Link></p>
      </div>
    </div>
  );
}
