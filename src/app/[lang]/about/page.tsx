import { notFound } from "next/navigation";
import { Navigation } from "lucide-react";
import { business } from "@/config/business";
import { products } from "@/data/products";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/sections/section-heading";
import { ProductStage } from "@/components/product/product-stage";
import { TrackedLink } from "@/components/contact-actions";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { reveal } from "@/lib/reveal";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata({ lang, path: "/about", title: d.meta.aboutTitle, description: d.meta.aboutDescription });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const t = dict.about;

  return (
    <>
      <section className="py-14 sm:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <SectionHeading as="h1" eyebrow={t.eyebrow} title={t.title} />
            <p className="mt-6 text-xl leading-relaxed text-ink">{t.lead}</p>
            {t.paragraphs.map((p) => (
              <p key={p} className="mt-5 text-[1.05rem] leading-relaxed text-muted">
                {p}
              </p>
            ))}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={routes.products(lang)} variant="navy">
                {dict.actions.exploreProducts}
              </ButtonLink>
              <ButtonLink href={routes.enquiry(lang, { type: "general" })} variant="outline">
                {dict.actions.sendEnquiry}
              </ButtonLink>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 self-start" {...reveal("right", 120)}>
            <ProductStage image={products[0].images[0]} lang={lang} sizes="(min-width: 1024px) 40vw, 100vw" className="col-span-2 aspect-[4/3]" />
            {products[1] && (
              <ProductStage image={products[1].images[0]} lang={lang} sizes="(min-width: 1024px) 20vw, 50vw" className="aspect-square" padding="p-4" />
            )}
            {products[0].images[1] && (
              <ProductStage image={products[0].images[1]} lang={lang} sizes="(min-width: 1024px) 20vw, 50vw" className="aspect-square" padding="p-3" />
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="values-title" className="border-y border-line bg-mist py-14 sm:py-20">
        <div className="container-page">
          <h2 id="values-title" className="text-3xl font-semibold sm:text-4xl">
            {t.valuesTitle}
          </h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {t.values.map((v, i) => (
              <li key={v.title} className="border-t-2 border-navy pt-5" {...reveal("up", i * 140)}>
                <h3 className="text-xl font-semibold">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="visit-title" className="py-14 sm:py-20">
        <div className="container-page flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 id="visit-title" className="text-3xl font-semibold sm:text-4xl">
              {t.visitTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{t.visitBody}</p>
            <p className="mt-3 text-[1.02rem] text-ink">{dict.brand.addressLines.join(", ")}</p>
          </div>
          <div {...reveal("right", 120)}>
          <TrackedLink
            href={business.mapsUrl}
            external
            event="directions_click"
            params={{ location: "about" }}
            className={buttonClass("primary", "lg", "shrink-0")}
          >
            <Navigation aria-hidden className="size-5" />
            {dict.actions.getDirections}
          </TrackedLink>
          </div>
        </div>
      </section>
    </>
  );
}
