"use client";

import Link from "next/link";
import { MailCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { Card } from "@/components/ui/primitives";

export default function VerifyEmailPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  return (
    <div className="dsc-container flex min-h-[65vh] items-center justify-center py-12">
      <Card className="max-w-md p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-dsc-sage text-dsc-forest">
          <MailCheck className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-extrabold text-dsc-forest">
          {isTa ? "உங்கள் மின்னஞ்சலைச் சரிபார்க்கவும்" : "Verify Your Email"}
        </h1>
        <p className="mt-2 text-sm text-dsc-muted">
          {isTa
            ? "உங்கள் கணக்கைச் செயல்படுத்த மின்னஞ்சல் இன்பாக்ஸில் உள்ள உறுதிப்படுத்தல் இணைப்பைக் கிளிக் செய்யவும்."
            : "We've sent a confirmation link to your email address. Please click it to activate your account."}
        </p>
        <Link href="/auth/login" className="dsc-btn-primary mt-6 w-full">
          {isTa ? "உள்நுழைவுப் பக்கம்" : "Back to Log In"}
        </Link>
      </Card>
    </div>
  );
}
