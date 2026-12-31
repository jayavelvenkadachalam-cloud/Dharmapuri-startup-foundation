"use client";

import { useLanguage } from "@/lib/i18n/context";
import { PageHero } from "@/components/layout/PageChrome";
import { Card } from "@/components/ui/primitives";

export default function AccessibilityPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";

  return (
    <div className="bg-dsc-cream">
      <PageHero
        badge={isTa ? "அணுகல்தன்மை" : "Accessibility"}
        title={isTa ? "அணுகல்தன்மை அறிக்கை" : "Accessibility Statement"}
        subtitle={
          isTa
            ? "WCAG 2.1 AA தரத்தை இலக்காகக் கொண்டு அனைவரும் பயன்படுத்தக்கூடிய வகையில் இத்தளம் வடிவமைக்கப்பட்டுள்ளது."
            : "Dharmapuri Startup Club strives to meet WCAG 2.1 Level AA accessibility standards for every visitor."
        }
      />
      <section className="dsc-container max-w-3xl py-12">
        <Card className="p-8 space-y-5 text-sm leading-7 text-dsc-ink/90">
          <p>
            {isTa
              ? "இந்த இணையதளத்தில் கீபோர்டு வழிசெலுத்தல், தெளிவான ஃபோகஸ் வளையங்கள், ஸ்க்ரீன்-ரீடர் இணக்கமான ARIA லேபிள்கள், 'Skip to main content' இணைப்பு, உயர் மாறுபாடு வண்ணங்கள் மற்றும் தமிழ் யூனிகோட் எழுத்துரு ஆதரவு (Noto Sans Tamil) ஆகியவை சேர்க்கப்பட்டுள்ளன."
              : "Our platform incorporates semantic HTML landmarks, a skip-to-content link, visible keyboard focus states, accessible form labels, ARIA attributes on interactive controls and dialogs, high-contrast forest green/cream/orange colors, and full Tamil Unicode font support (Noto Sans Tamil)."}
          </p>
          <p>
            {isTa
              ? "ஏதேனும் அணுகல்தன்மைச் சிக்கலை நீங்கள் கண்டறிந்தால், தயவுசெய்து தொடர்புப் பக்கம் மூலம் எங்களுக்குத் தெரிவிக்கவும்."
              : "If you encounter any accessibility barrier on this website, please reach out through our Contact page so we can address it promptly. [Contact email: To be updated]"}
          </p>
        </Card>
      </section>
    </div>
  );
}
