"use client";

import { useLanguage } from "@/lib/i18n/context";
import { PageHero } from "@/components/layout/PageChrome";

export default function TermsPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  return (
    <div>
      <PageHero
        title={isTa ? "விதிமுறைகள் மற்றும் நிபந்தனைகள்" : "Terms and Conditions"}
        subtitle={isTa ? "DSF தளத்தைப் பயன்படுத்துவதற்கான பொது விதிமுறைகள்." : "General terms governing use of the DSF website and community features."}
      />
      <section className="dsf-container max-w-3xl py-12 space-y-5 text-sm leading-7 text-slate-700">
        <p>
          {isTa
            ? "[திருத்தக்கூடிய கொள்கை வார்ப்புரு] பயனர்கள் தாங்கள் சமர்ப்பிக்கும் ஸ்டார்ட்அப் மற்றும் தொடர்புத் தகவல்கள் உண்மையானவை என்பதை உறுதிப்படுத்த வேண்டும். நிர்வாகம் எந்தவொரு பதிவையும் சரிபார்க்கவோ நிராகரிக்கவோ உரிமை பெற்றுள்ளது."
            : "[Editable Legal Template] Users agree to submit accurate information for startup profiles, applications, and enquiries. DSF administrators reserve the right to review, approve, reject, or remove listings that violate community standards."}
        </p>
        <p>
          {isTa
            ? "அனுமதிக்கப்பட்ட படங்கள் (JPG/PNG/WebP) மற்றும் PDF ஆவணங்கள் (அதிகபட்சம் 5 MB) மட்டுமே பதிவேற்றப்பட வேண்டும்."
            : "Only permitted file formats (JPG, PNG, WebP images and PDF documents up to 5 MB) may be uploaded."}
        </p>
      </section>
    </div>
  );
}
