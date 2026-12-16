import type { Locale } from "@/i18n/config";
import { WhatsAppButton } from "../contact-actions";

/** Floating WhatsApp button for larger screens (phones use the bottom action bar). */
export function FloatingWhatsApp({ lang, label }: { lang: Locale; label: string }) {
  return (
    <div className="fixed right-6 bottom-6 z-30 hidden lg:block">
      <WhatsAppButton
        lang={lang}
        type="general"
        label={<span className="pr-1">{label}</span>}
        variant="whatsapp"
        size="lg"
        className="shadow-[0_8px_24px_rgba(16,43,64,0.25)]"
        location="floating"
      />
    </div>
  );
}
