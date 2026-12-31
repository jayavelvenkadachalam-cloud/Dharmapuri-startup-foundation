"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { PageHero } from "@/components/layout/PageChrome";
import { Card } from "@/components/ui/primitives";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

const ROLES = [
  { id: "entrepreneur", en: "Entrepreneur", ta: "தொழில்முனைவோர்" },
  { id: "mentor", en: "Mentor", ta: "வழிகாட்டி" },
  { id: "partner", en: "Partner", ta: "பங்குதாரர்" },
  { id: "volunteer", en: "Volunteer", ta: "தன்னார்வலர்" },
];

export default function JoinPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  const [role, setRole] = useState("entrepreneur");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    const fd = new FormData(e.currentTarget);
    const password = String(fd.get("password") || "");
    const confirm = String(fd.get("confirm_password") || "");
    const email = String(fd.get("email") || "");
    const fullName = String(fd.get("full_name") || "");

    if (password.length < 8) {
      setError(isTa ? "கடவுச்சொல் குறைந்தது 8 எழுத்துகளாக இருக்க வேண்டும்." : "Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirm) {
      setError(isTa ? "கடவுச்சொற்கள் பொருந்தவில்லை." : "Passwords do not match.");
      return;
    }

    const supabase = createClient();
    if (!supabase || !isSupabaseConfigured()) {
      setSuccess(
        isTa
          ? "படிவம் வெற்றிகரமாகச் சரிபார்க்கப்பட்டது (டெமோ பயன்முறை). நேரடி கணக்கு உருவாக்க Supabase URL-ஐ .env.local கோப்பில் இணைக்கவும்."
          : "Registration validated in demo mode! Add NEXT_PUBLIC_SUPABASE_URL in .env.local to activate live account creation and email verification."
      );
      e.currentTarget.reset();
      return;
    }

    setLoading(true);
    const { error: authErr } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName, role, preferred_language: lang },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    setLoading(false);
    if (authErr) {
      setError(authErr.message);
      return;
    }
    setSuccess(
      isTa
        ? "கணக்கு உருவாக்கப்பட்டது! உறுதிப்படுத்தல் இணைப்பிற்கு உங்கள் மின்னஞ்சலைச் சரிபார்க்கவும்."
        : "Account created! Please check your email inbox to verify your address."
    );
    e.currentTarget.reset();
  }

  return (
    <div className="bg-dsc-cream">
      <PageHero
        badge={isTa ? "இணையுங்கள்" : "Join Us"}
        title={isTa ? "தர்மபுரி ஸ்டார்ட்அப் கிளப்பில் இணையுங்கள்" : "Join Dharmapuri Startup Club"}
        subtitle={
          isTa
            ? "தொழில்முனைவோர், வழிகாட்டி, பங்குதாரர் அல்லது தன்னார்வலராகப் பதிவு செய்து சமூகத்தில் இணையுங்கள்."
            : "Register as an entrepreneur, mentor, partner, or volunteer to participate in Dharmapuri's growing startup community."
        }
      />

      <section className="dsc-container py-12">
        <Card className="mx-auto max-w-2xl p-6 sm:p-10">
          {error && (
            <div role="alert" className="mb-5 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-900">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}
          {success && (
            <div role="status" className="mb-5 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <span className="dsc-label">{isTa ? "உங்கள் பொறுப்பு *" : "Select Your Role *"}</span>
              <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {ROLES.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRole(r.id)}
                    aria-pressed={role === r.id}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                      role === r.id
                        ? "border-dsc-forest bg-dsc-forest text-white"
                        : "border-dsc-border bg-dsc-cream text-dsc-forest hover:bg-dsc-sage"
                    }`}
                  >
                    {isTa ? r.ta : r.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div><label htmlFor="j-name" className="dsc-label">{isTa ? "முழுப் பெயர் *" : "Full Name *"}</label><input id="j-name" name="full_name" required className="dsc-input" /></div>
              <div><label htmlFor="j-email" className="dsc-label">{isTa ? "மின்னஞ்சல் *" : "Email *"}</label><input id="j-email" name="email" type="email" required className="dsc-input" /></div>
              <div><label htmlFor="j-phone" className="dsc-label">{isTa ? "தொலைபேசி" : "Phone"}</label><input id="j-phone" name="phone" className="dsc-input" /></div>
              <div><label htmlFor="j-district" className="dsc-label">{isTa ? "மாவட்டம் *" : "District *"}</label><input id="j-district" name="district" defaultValue="Dharmapuri" required className="dsc-input" /></div>
              <div className="sm:col-span-2"><label htmlFor="j-org" className="dsc-label">{isTa ? "நிறுவனம் / கல்லூரி" : "Organization / Institution"}</label><input id="j-org" name="organization" className="dsc-input" /></div>
              <div><label htmlFor="j-pw" className="dsc-label">{isTa ? "கடவுச்சொல் *" : "Password *"}</label><input id="j-pw" name="password" type="password" minLength={8} required className="dsc-input" /></div>
              <div><label htmlFor="j-pw2" className="dsc-label">{isTa ? "கடவுச்சொல் உறுதி *" : "Confirm Password *"}</label><input id="j-pw2" name="confirm_password" type="password" minLength={8} required className="dsc-input" /></div>
            </div>

            <label className="flex items-start gap-2.5 text-xs text-dsc-muted">
              <input type="checkbox" required className="mt-0.5 h-4 w-4 rounded border-dsc-border text-dsc-forest" />
              <span>
                {isTa ? "தனியுரிமைக் கொள்கை மற்றும் பயன்பாட்டு விதிமுறைகளுக்கு சம்மதிக்கிறேன்." : "I agree to the "}{" "}
                <Link href="/privacy" className="font-semibold text-dsc-forest underline">Privacy Policy</Link>{" "}
                &amp;{" "}
                <Link href="/terms" className="font-semibold text-dsc-forest underline">Terms of Use</Link>.
              </span>
            </label>

            <button type="submit" disabled={loading} className="dsc-btn-primary w-full py-3.5">
              {loading ? (isTa ? "உருவாக்கப்படுகிறது..." : "Creating account...") : (isTa ? "பதிவு செய்க" : "Create Account")}
            </button>
          </form>
        </Card>
      </section>
    </div>
  );
}
