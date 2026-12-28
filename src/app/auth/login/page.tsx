"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function LoginPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const configured = isSupabaseConfigured();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const supabase = createClient();
    if (!supabase) {
      setError(t.auth.supabaseWarning);
      return;
    }
    setLoading(true);
    const { error: authErr } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (authErr) {
      setError(authErr.message);
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="dsf-container flex min-h-[70vh] items-center justify-center py-12">
      <div className="w-full max-w-md rounded-3xl border border-dsf-border bg-white p-8 shadow-card">
        <h1 className="font-display text-2xl font-extrabold text-dsf-navy">{t.auth.loginTitle}</h1>
        <p className="mt-1.5 text-sm text-dsf-muted">{t.auth.loginSubtitle}</p>

        {!configured && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{t.auth.supabaseWarning}</span>
          </div>
        )}
        {error && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="dsf-label">{t.auth.email}</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="dsf-input" />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label className="dsf-label">{t.auth.password}</label>
              <Link href="/auth/forgot-password" className="text-xs font-medium text-dsf-blue hover:underline">
                {t.auth.forgotLink}
              </Link>
            </div>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="dsf-input" />
          </div>
          <button type="submit" disabled={loading} className="dsf-btn-primary w-full">
            {loading ? t.common.loading : t.auth.signInBtn}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-dsf-muted">
          {t.auth.noAccount}{" "}
          <Link href="/auth/register" className="font-semibold text-dsf-blue hover:underline">
            {t.nav.register}
          </Link>
        </p>
      </div>
    </div>
  );
}
