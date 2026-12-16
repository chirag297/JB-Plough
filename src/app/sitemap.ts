import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { locales, localeMeta } from "@/i18n/config";
import { absoluteUrl } from "@/lib/seo";

const pages = ["", "/products", "/about", "/gallery", "/contact", "/privacy-policy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...pages, ...products.map((p) => `/products/${p.slug}`)];
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: absoluteUrl(`/${lang}${path}`),
      changeFrequency: path === "/privacy-policy" ? ("yearly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : path.startsWith("/products") ? 0.9 : 0.6,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [localeMeta[l].htmlLang, absoluteUrl(`/${l}${path}`)])),
      },
      ...(path.startsWith("/products/")
        ? { images: products.find((p) => `/products/${p.slug}` === path)!.images.map((i) => absoluteUrl(i.src)) }
        : {}),
    })),
  );
}
