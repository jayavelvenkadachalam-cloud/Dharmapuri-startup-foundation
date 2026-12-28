"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/lib/i18n/context";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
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
    const { error: authErr } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (authErr) setError(authErr.message);
    else router.push("/dashboard");
  }

  return (
    <div className="dsf-container flex min-h-[70vh] items-center justify-center py-12">
      <div className="w-full max-w-md rounded-3xl border border-dsf-border bg-white p-8 shadow-card">
        <h1 className="font-display text-2xl font-extrabold text-dsf-navy">{t.auth.resetTitle}</h1>
        <p className="mt-1.5 text-sm text-dsf-muted">{t.auth.resetSubtitle}</p>
        {error && <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900">{error}</div>}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div><label className="dsf-label">{t.auth.password}</label><input type="password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} className="dsf-input" /></div>
          <button type="submit" disabled={loading} className="dsf-btn-primary w-full">{loading ? t.common.loading : t.auth.updatePasswordBtn}</button>
        </form>
      </div>
    </div>
  );
}
