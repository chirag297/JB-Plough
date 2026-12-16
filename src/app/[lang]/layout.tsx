import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Barlow, Inter, Noto_Sans_Gujarati } from "next/font/google";
import "../globals.css";
import { business } from "@/config/business";
import { hasLocale, locales, localeMeta } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { localBusinessJsonLd } from "@/lib/seo";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { AnalyticsScript } from "@/components/analytics-script";
import { JsonLd } from "@/components/json-ld";
import { RevealScript } from "@/components/motion/reveal-script";

const barlow = Barlow({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-barlow", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const gujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-gujarati",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#102B40",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    metadataBase: new URL(business.siteUrl),
    title: { default: dict.meta.homeTitle, template: `%s | ${business.brandName}` },
    description: dict.meta.homeDescription,
    applicationName: business.brandName,
    formatDetection: { telephone: false, email: false, address: false },
    robots: { index: true, follow: true },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html
      lang={localeMeta[lang].htmlLang}
      className={`${barlow.variable} ${inter.variable} ${gujarati.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col">
        <RevealScript />
        <Header lang={lang} nav={dict.nav} brand={dict.brand} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer lang={lang} dict={dict} />
        <MobileActionBar lang={lang} dict={dict} />
        <FloatingWhatsApp lang={lang} label={dict.floating.whatsapp} />
        <JsonLd data={localBusinessJsonLd(lang)} />
        <AnalyticsScript />
      </body>
    </html>
  );
}
