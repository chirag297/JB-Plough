import { ClipboardList } from "lucide-react";
import type { Product } from "@/data/products";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/lib/routes";
import { EmailEnquiryButton, TrackedLink, WhatsAppButton } from "../contact-actions";
import { buttonClass } from "../ui/button";

/** The three product actions: WhatsApp price, request specifications, email enquiry. */
export function ProductCtas({
  product,
  lang,
  actions,
  location,
  stacked,
}: {
  product: Product;
  lang: Locale;
  actions: Dictionary["actions"];
  location: string;
  stacked?: boolean;
}) {
  const name = product.name[lang];
  return (
    <div className={`flex gap-3 ${stacked ? "flex-col" : "flex-col sm:flex-row sm:flex-wrap"}`}>
      <WhatsAppButton
        lang={lang}
        type="quote"
        productName={name}
        productSlug={product.slug}
        label={actions.priceOnWhatsApp}
        location={location}
      />
      <TrackedLink
        href={routes.enquiry(lang, { type: "specs", product: product.slug })}
        event="quote_request"
        params={{ location, product: product.slug, enquiry_type: "specs" }}
        className={buttonClass("navy")}
      >
        <ClipboardList aria-hidden className="size-5" />
        {actions.requestSpecs}
      </TrackedLink>
      <EmailEnquiryButton
        lang={lang}
        label={actions.emailEnquiry}
        productName={product.enquiryName}
        productSlug={product.slug}
        location={location}
      />
    </div>
  );
}
