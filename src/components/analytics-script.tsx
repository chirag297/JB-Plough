import Script from "next/script";
import { business } from "@/config/business";

/** Loads Google Analytics 4 only when NEXT_PUBLIC_GA_ID is set. */
export function AnalyticsScript() {
  const id = business.gaMeasurementId;
  if (!/^G-[A-Z0-9]+$/i.test(id)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}
