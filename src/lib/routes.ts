import type { Locale } from "@/i18n/config";
import type { EnquiryType } from "./whatsapp";

export const routes = {
  home: (l: Locale) => `/${l}`,
  products: (l: Locale) => `/${l}/products`,
  product: (l: Locale, slug: string) => `/${l}/products/${slug}`,
  about: (l: Locale) => `/${l}/about`,
  gallery: (l: Locale) => `/${l}/gallery`,
  contact: (l: Locale) => `/${l}/contact`,
  privacy: (l: Locale) => `/${l}/privacy-policy`,
  /** Contact page with the enquiry form pre-filled. */
  enquiry: (l: Locale, opts: { type?: EnquiryType; product?: string } = {}) => {
    const q = new URLSearchParams();
    if (opts.type) q.set("type", opts.type);
    if (opts.product) q.set("product", opts.product);
    const qs = q.toString();
    return `/${l}/contact${qs ? `?${qs}` : ""}#enquiry`;
  },
};

/** Path without the locale prefix, used for language switching and alternates. */
export const stripLocale = (pathname: string) => pathname.replace(/^\/(en|gu)(?=\/|$)/, "") || "";
