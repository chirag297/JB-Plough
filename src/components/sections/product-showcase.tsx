import Link from "next/link";
import { ArrowRight, Check, Images } from "lucide-react";
import { products } from "@/data/products";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/lib/routes";
import { ProductCtas } from "../product/product-ctas";
import { ProductStage } from "../product/product-stage";
import { SectionHeading } from "./section-heading";
import { reveal } from "@/lib/reveal";

/** Catalogue rows: large photo + description, applications and enquiry actions. */
export function ProductShowcase({
  lang,
  dict,
  headingAs = "h2",
}: {
  lang: Locale;
  dict: Dictionary;
  headingAs?: "h1" | "h2";
}) {
  const t = dict.products;
  const ItemHeading = headingAs === "h1" ? "h2" : "h3";
  return (
    <section aria-labelledby="products-title" className="py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading id="products-title" as={headingAs} eyebrow={t.eyebrow} title={t.title} body={t.body} />

        <ol className="mt-12 grid gap-14 sm:mt-16 lg:gap-20">
          {products.map((p, i) => (
            <li key={p.slug} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <Link
                href={routes.product(lang, p.slug)}
                className={`group block ${i % 2 ? "lg:order-2" : ""}`}
                {...reveal(i % 2 ? "right" : "left")}
                aria-label={`${p.name[lang]} – ${dict.actions.viewDetails}`}
              >
                <ProductStage
                  image={p.images[0]}
                  lang={lang}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="aspect-[4/3] w-full transition-[filter] duration-300 group-hover:brightness-[0.98]"
                >
                  <span className="absolute top-0 left-0 bg-navy px-3 py-2 font-heading text-sm font-semibold text-white">
                    0{i + 1}
                  </span>
                  {p.images.length > 1 && (
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 bg-white px-2.5 py-1 text-[0.8rem] font-semibold text-navy">
                      <Images aria-hidden className="size-4" />
                      {p.images.length} {t.photos}
                    </span>
                  )}
                </ProductStage>
              </Link>

              <div {...reveal(i % 2 ? "left" : "right", 150)}>
                <ItemHeading className="text-[1.75rem] leading-tight font-semibold sm:text-[2.1rem]">
                  <Link href={routes.product(lang, p.slug)} className="hover:text-orange-600">
                    {p.name[lang]}
                  </Link>
                </ItemHeading>
                <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">{p.summary[lang]}</p>

                <h4 className="mt-7 font-heading text-sm font-semibold tracking-[0.12em] text-navy uppercase">
                  {t.applications}
                </h4>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {p.applications[lang].map((a) => (
                    <li key={a} className="flex gap-2.5 text-[0.97rem] leading-snug text-ink">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-orange-600" />
                      {a}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <ProductCtas product={p} lang={lang} actions={dict.actions} location={`catalogue_${p.slug}`} />
                </div>
                <Link
                  href={routes.product(lang, p.slug)}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 font-heading font-semibold text-navy underline-offset-4 hover:underline"
                >
                  {dict.actions.viewDetails}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
