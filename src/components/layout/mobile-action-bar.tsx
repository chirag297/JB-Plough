import { FileText } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/lib/routes";
import { CallButton, TrackedLink, WhatsAppButton } from "../contact-actions";

/** Sticky bottom bar on phones and tablets: Call, WhatsApp, Get Quote. */
export function MobileActionBar({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const cell =
    "flex min-h-16 flex-1 flex-col items-center justify-center gap-1 font-heading text-[0.9rem] font-semibold [&_svg]:size-5";
  return (
    <nav
      aria-label={dict.mobileBar.label}
      className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(16,43,64,0.08)] lg:hidden"
    >
      <CallButton lang={lang} label={dict.actions.call} unstyled className={`${cell} text-navy`} location="mobile_bar" />
      <WhatsAppButton
        lang={lang}
        type="general"
        label={dict.actions.whatsapp}
        unstyled
        className={`${cell} border-x border-line text-whatsapp`}
        location="mobile_bar"
      />
      <TrackedLink
        href={routes.enquiry(lang, { type: "quote" })}
        event="quote_request"
        params={{ location: "mobile_bar" }}
        className={`${cell} bg-orange text-navy`}
      >
        <FileText aria-hidden />
        {dict.actions.quote}
      </TrackedLink>
    </nav>
  );
}
