import type { Metadata } from "next";
import { Inter, Manrope, Noto_Sans_Tamil } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/context";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import type { Language } from "@/lib/types";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-tamil",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dharmapuri Startup Foundation (DSF)",
    template: "%s | Dharmapuri Startup Foundation",
  },
  description:
    "Dharmapuri Startup Foundation (DSF) is a new bilingual (English & Tamil) initiative encouraging entrepreneurship, connecting innovators, sharing learning resources, and exploring local opportunities in Dharmapuri district.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const rawLang = cookieStore.get("dsf_lang")?.value;
  const initialLang: Language = rawLang === "ta" ? "ta" : "en";

  return (
    <html
      lang={initialLang}
      className={`${inter.variable} ${manrope.variable} ${notoTamil.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-dsf-navy">
        <LanguageProvider initialLang={initialLang}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTop />
        </LanguageProvider>
      </body>
    </html>
  );
}
