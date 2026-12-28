"use client";

import { useLanguage } from "@/lib/i18n/context";
import { PageHero } from "@/components/layout/PageChrome";

export default function DisclaimerPage() {
  const { lang } = useLanguage();
  const isTa = lang === "ta";
  return (
    <div>
      <PageHero
        title={isTa ? "பொறுப்புத் துறப்பு" : "Disclaimer"}
        subtitle={isTa ? "மாதிரித் தரவு மற்றும் சாத்தியமான வாய்ப்புகள் குறித்த முக்கியத் தகவல்." : "Important notice regarding demo data, new initiative status, and district opportunities."}
      />
      <section className="dsf-container max-w-3xl py-12 space-y-5 text-sm leading-7 text-slate-700">
        <p>
          {isTa
            ? "தர்மபுரி ஸ்டார்ட்அப் அறக்கட்டளை (DSF) ஒரு புதிய முயற்சியாகும். இத்தளத்தில் 'மாதிரித் தரவு' (DEMO DATA) எனக் குறிக்கப்பட்ட எந்தப் பதிவும் உண்மையான அரசு அங்கீகாரமோ, கூட்டாண்மையோ, முதலீட்டாளர் உறுதிமொழியோ அல்லது புள்ளிவிவரமோ அல்ல."
            : "Dharmapuri Startup Foundation (DSF) is a new initiative. Entries labelled DEMO DATA illustrate platform features and do not represent verified government approvals, official partnerships, investors, funding commitments, or historical counts."}
        </p>
        <p>
          {isTa
            ? "மாவட்ட வாய்ப்புகள் பகுதியில் உள்ள தகவல்கள் அனைத்தும் சாத்தியமான யோசனைகள் மட்டுமே. வணிக முடிவுகளை எடுப்பதற்கு முன் சுயாதீன சந்தை ஆய்வு மற்றும் நிபுணர் ஆலோசனை பெறுவது அவசியம்."
            : "Categories listed under Dharmapuri District Opportunities are potential areas for exploration only. Always conduct independent feasibility, legal, and financial research before making business decisions."}
        </p>
      </section>
    </div>
  );
}
