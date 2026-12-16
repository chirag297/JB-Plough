import { Mail, Phone, UserRound } from "lucide-react";
import { business, formatPhone } from "@/config/business";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { isWhatsAppConfigured } from "@/lib/whatsapp";
import { CallButton, TrackedLink, WhatsAppButton } from "../contact-actions";

/** Direct contact panel: owner, phone numbers, WhatsApp and email from src/config/business.ts. */
export function SpeakPanel({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.contact;
  const hasDirect = business.phones.length > 0 || isWhatsAppConfigured();
  return (
    <div className="border-t-4 border-orange bg-mist p-6 sm:p-8">
      <h3 className="text-xl font-semibold">{t.speakTitle}</h3>
      <p className="mt-2 leading-relaxed text-muted">{t.speakBody}</p>

      {business.owner && (
        <p className="mt-5 flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center bg-navy text-white">
            <UserRound aria-hidden className="size-5" />
          </span>
          <span>
            <span className="block text-sm font-semibold text-muted">{t.ownerTitle}</span>
            <span className="block font-heading text-lg font-semibold text-navy">{business.owner[lang]}</span>
          </span>
        </p>
      )}

      {business.phones.length > 0 && (
        <ul className="mt-5 divide-y divide-line border-y border-line">
          {business.phones.map((p) => (
            <li key={p.number}>
              <TrackedLink
                href={`tel:+${p.number}`}
                event="phone_click"
                params={{ location: "contact_list", line: p.label.en }}
                className="flex min-h-14 items-center justify-between gap-4 font-semibold text-navy hover:text-orange-600"
              >
                <span className="text-sm text-muted">{t.phoneTitle}</span>
                <span className="flex items-center gap-2 text-lg tabular-nums">
                  <Phone aria-hidden className="size-4" />
                  {formatPhone(p.number)}
                </span>
              </TrackedLink>
            </li>
          ))}
        </ul>
      )}

      {hasDirect ? (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <CallButton lang={lang} label={dict.actions.call} location="contact_panel" />
          <WhatsAppButton lang={lang} type="general" label={dict.actions.whatsapp} location="contact_panel" />
        </div>
      ) : (
        <p className="mt-5 border-l-2 border-line pl-4 text-[0.95rem] leading-relaxed text-ink/80">{t.numbersPending}</p>
      )}

      {business.email && (
        <p className="mt-6">
          <span className="block text-sm font-semibold text-muted">{t.emailTitle}</span>
          <TrackedLink
            href={`mailto:${business.email}`}
            event="quote_request"
            params={{ location: "contact_panel", via: "mailto" }}
            className="mt-1 inline-flex min-h-11 items-center gap-2 font-semibold break-all text-navy underline-offset-4 hover:underline"
          >
            <Mail aria-hidden className="size-4 shrink-0" />
            {business.email}
          </TrackedLink>
        </p>
      )}
    </div>
  );
}
