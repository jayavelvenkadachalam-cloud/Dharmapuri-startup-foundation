import type { Metadata } from "next";
import { DM_Sans, Manrope, Noto_Sans_Tamil } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/context";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import type { Language } from "@/lib/types";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-tamil",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dharmapuristartupclub.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dharmapuri Startup Club — Empowering Dharmapuri's Entrepreneurs",
    template: "%s | Dharmapuri Startup Club",
  },
  description:
    "Dharmapuri Startup Club is an independent, inclusive community initiative connecting entrepreneurs, mentors, innovators, women founders, and rural builders across Dharmapuri district, Tamil Nadu.",
  keywords: [
    "Dharmapuri startups",
    "Dharmapuri entrepreneurship",
    "Tamil Nadu startup ecosystem",
    "startup community Dharmapuri",
    "startup incubation Tamil Nadu",
    "entrepreneurs in Dharmapuri",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["ta_IN"],
    siteName: "Dharmapuri Startup Club",
    title: "Dharmapuri Startup Club — Empowering Dharmapuri's Entrepreneurs",
    description:
      "Building an inclusive startup ecosystem through mentorship, networking, events, and access to resources in Dharmapuri, Tamil Nadu.",
  },
  alternates: {
    canonical: "/",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const rawLang = cookieStore.get("dsf_lang")?.value;
  const initialLang: Language = rawLang === "ta" ? "ta" : "en";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Dharmapuri Startup Club",
    url: siteUrl,
    description:
      "An independent community initiative building an inclusive startup ecosystem in Dharmapuri district, Tamil Nadu.",
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Dharmapuri, Tamil Nadu, India",
    },
  };

  return (
    <html
      lang={initialLang}
      className={`${dmSans.variable} ${manrope.variable} ${notoTamil.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-dsc-cream text-dsc-ink antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider initialLang={initialLang}>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
