import { Info } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/lib/routes";
import { TrackedLink, WhatsAppButton } from "../contact-actions";
import { buttonClass } from "../ui/button";
import { reveal } from "@/lib/reveal";

export function SubsidyBand({ lang, dict, productName, productSlug }: { lang: Locale; dict: Dictionary; productName?: string; productSlug?: string }) {
  const t = dict.subsidy;
  return (
    <section aria-labelledby="subsidy-title" className="bg-navy text-white">
      <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div {...reveal("left")}>
          <p className="eyebrow !text-orange">{t.eyebrow}</p>
          <h2 id="subsidy-title" className="mt-4 text-[1.9rem] leading-[1.12] font-semibold !text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{t.body}</p>
          <p className="mt-6 flex max-w-2xl gap-3 border-l-2 border-orange pl-4 text-[0.95rem] leading-relaxed text-white/70">
            <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-orange" />
            {t.disclaimer}
          </p>
        </div>
        <div className="flex flex-col gap-3 lg:items-stretch" {...reveal("right", 150)}>
          <TrackedLink
            href={routes.enquiry(lang, { type: "subsidy", product: productSlug })}
            event="quote_request"
            params={{ location: "subsidy_band", enquiry_type: "subsidy", product: productSlug }}
            className={buttonClass("primary", "lg")}
          >
            {dict.actions.askSubsidy}
          </TrackedLink>
          <WhatsAppButton
            lang={lang}
            type="subsidy"
            productName={productName}
            productSlug={productSlug}
            label={`${dict.actions.askSubsidy} – WhatsApp`}
            variant="outline-light"
            size="lg"
            location="subsidy_band"
          />
        </div>
      </div>
    </section>
  );
}
