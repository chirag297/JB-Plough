import type { Metadata } from "next";
import { business } from "@/config/business";
import { locales, localeMeta, type Locale } from "@/i18n/config";
import type { Product } from "@/data/products";

export const absoluteUrl = (path: string) => `${business.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

const defaultOgImage = {
  url: "/images/products/hydraulic-reversible-plough-front.jpg",
  width: 1582,
  height: 1644,
  alt: "JB Plough hydraulic reversible plough",
};

/** Page metadata with canonical URL, language alternates and Open Graph. `path` excludes the locale, e.g. "/products". */
export function pageMetadata(opts: {
  lang: Locale;
  path: string;
  title: string;
  description: string;
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const { lang, path, title, description } = opts;
  const languages = Object.fromEntries(locales.map((l) => [localeMeta[l].htmlLang, `/${l}${path}`]));
  const image = opts.image ?? defaultOgImage;
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { ...languages, "x-default": `/en${path}` },
    },
    openGraph: {
      type: "website",
      siteName: business.brandName,
      title,
      description,
      url: `/${lang}${path}`,
      locale: localeMeta[lang].ogLocale,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

const addressLine = () => {
  const a = business.address;
  return `${a.street}, ${a.locality}, Taluka ${a.taluka}, District ${a.district}, ${a.state}, ${a.country}`;
};
export { addressLine };

/** LocalBusiness structured data. Phone and email are included only once they are configured. */
export function localBusinessJsonLd(lang: Locale) {
  const a = business.address;
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${business.siteUrl}/#business`,
    name: business.brandName,
    description:
      "Agricultural implement workshop building hydraulic reversible ploughs and disc ploughs at Sarla, Taluka Muli, District Surendranagar, Gujarat.",
    url: absoluteUrl(`/${lang}`),
    image: absoluteUrl(defaultOgImage.url),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${a.street}, ${a.locality}`,
      addressLocality: a.locality,
      addressRegion: a.state,
      addressCountry: a.countryCode,
    },
    geo: { "@type": "GeoCoordinates", latitude: business.geo.latitude, longitude: business.geo.longitude },
    hasMap: business.mapsUrl,
    areaServed: ["Sarla", "Muli", "Surendranagar", "Gujarat"],
    ...(business.phones[0] ? { telephone: `+${business.phones[0].number}` } : {}),
    ...(business.email ? { email: business.email } : {}),
  };
}

/** Product structured data. No price, rating or review data is included because none is verified. */
export function productJsonLd(product: Product, lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name[lang],
    description: product.summary[lang],
    image: product.images.map((i) => absoluteUrl(i.src)),
    url: absoluteUrl(`/${lang}/products/${product.slug}`),
    category: "Agricultural machinery > Tillage implements",
    brand: { "@type": "Brand", name: business.brandName },
    manufacturer: { "@id": `${business.siteUrl}/#business` },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}
