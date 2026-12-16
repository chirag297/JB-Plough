import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Info } from "lucide-react";
import { getProduct, products } from "@/data/products";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { routes } from "@/lib/routes";
import { breadcrumbJsonLd, pageMetadata, productJsonLd } from "@/lib/seo";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductCtas } from "@/components/product/product-ctas";
import { ProductStage } from "@/components/product/product-stage";
import { TrackProductView } from "@/components/product/track-product-view";
import { SubsidyBand } from "@/components/sections/subsidy-band";
import { EnquirySection } from "@/components/sections/enquiry-section";
import { JsonLd } from "@/components/json-ld";
import { reveal } from "@/lib/reveal";

export function generateStaticParams() {
  return locales.flatMap((lang) => products.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/products/[slug]">) {
  const { lang, slug } = await params;
  const product = getProduct(slug);
  if (!hasLocale(lang) || !product) return {};
  const img = product.images[0];
  return pageMetadata({
    lang,
    path: `/products/${slug}`,
    title: product.seo.title[lang],
    description: product.seo.description[lang],
    image: { url: img.src, width: img.width, height: img.height, alt: img.alt[lang] },
  });
}

export default async function ProductPage({ params }: PageProps<"/[lang]/products/[slug]">) {
  const { lang, slug } = await params;
  const product = getProduct(slug);
  if (!hasLocale(lang) || !product) notFound();
  const dict = getDictionary(lang);
  const t = dict.products;
  const others = products.filter((p) => p.slug !== slug);

  return (
    <>
      <TrackProductView slug={slug} lang={lang} />

      <div className="border-b border-line bg-white">
        <nav aria-label="Breadcrumb" className="container-page py-4 text-sm">
          <ol className="flex flex-wrap items-center gap-2 text-muted">
            <li>
              <Link href={routes.home(lang)} className="hover:text-navy">
                {dict.nav.home}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={routes.products(lang)} className="hover:text-navy">
                {dict.nav.products}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="font-medium text-navy">
              {product.name[lang]}
            </li>
          </ol>
        </nav>
      </div>

      <section className="py-10 sm:py-14">
        <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div {...reveal("left")}>
            <ProductGallery product={product} lang={lang} labels={dict.lightbox} />
          </div>

          <div className="lg:pt-2" {...reveal("right", 120)}>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="mt-4 text-[2.3rem] leading-[1.08] font-semibold sm:text-5xl">{product.name[lang]}</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">{product.summary[lang]}</p>
            <div className="mt-8">
              <ProductCtas product={product} lang={lang} actions={dict.actions} location={`product_${slug}`} stacked />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="detail-title" className="border-t border-line bg-mist py-14 sm:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div {...reveal("up")}>
            <h2 id="detail-title" className="text-3xl font-semibold">
              {t.detailIntro}
            </h2>
            <div className="mt-5 grid gap-4 text-[1.05rem] leading-relaxed text-ink/85">
              {product.description[lang].map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <h3 className="mt-10 text-xl font-semibold">{t.applications}</h3>
            <ul className="mt-4 grid gap-3">
              {product.applications[lang].map((a) => (
                <li key={a} className="flex gap-3 border-b border-line pb-3 text-[1.02rem]">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-orange-600" />
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div {...reveal("up", 150)}>
            <h2 className="text-3xl font-semibold">{t.specsTitle}</h2>
            <table className="mt-5 w-full border-collapse bg-white text-left text-[0.98rem]">
              <caption className="sr-only">
                {product.name[lang]} – {t.specsTitle}
              </caption>
              <tbody>
                {product.specs.map((s) => (
                  <tr key={s.label.en} className="border-b border-line last:border-b-0">
                    <th scope="row" className="w-1/2 px-5 py-4 font-semibold text-navy">
                      {s.label[lang]}
                    </th>
                    <td className="px-5 py-4 text-muted">{s.value ? s.value[lang] : t.specOnRequest}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 flex gap-3 text-[0.95rem] leading-relaxed text-muted">
              <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-orange-600" />
              {t.specsNote}
            </p>
          </div>
        </div>
      </section>

      <SubsidyBand lang={lang} dict={dict} productName={product.name[lang]} productSlug={slug} />

      <EnquirySection
        lang={lang}
        dict={dict}
        title={t.enquireTitle}
        body={t.enquireBody}
        defaultProduct={slug}
        defaultType="quote"
      />

      {others.length > 0 && (
        <section aria-labelledby="others-title" className="border-t border-line py-14 sm:py-20">
          <div className="container-page">
            <div className="flex items-end justify-between gap-6">
              <h2 id="others-title" className="text-3xl font-semibold">
                {t.otherProducts}
              </h2>
              <Link
                href={routes.products(lang)}
                className="inline-flex min-h-11 items-center gap-2 font-heading font-semibold text-navy hover:underline"
              >
                <ArrowLeft aria-hidden className="size-4" />
                {dict.actions.backToProducts}
              </Link>
            </div>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {others.map((p, i) => (
                <li key={p.slug} {...reveal("up", i * 120)}>
                  <Link href={routes.product(lang, p.slug)} className="group grid gap-0 border border-line sm:grid-cols-[1fr_1fr]">
                    <ProductStage image={p.images[0]} lang={lang} sizes="(min-width: 768px) 25vw, 100vw" className="aspect-[4/3]" padding="p-5" />
                    <span className="flex flex-col justify-center p-6">
                      <span className="font-heading text-2xl font-semibold text-navy group-hover:text-orange-600">{p.name[lang]}</span>
                      <span className="mt-3 inline-flex items-center gap-2 font-heading font-semibold text-navy">
                        {dict.actions.viewDetails}
                        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <JsonLd data={productJsonLd(product, lang)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dict.nav.home, path: `/${lang}` },
          { name: dict.nav.products, path: `/${lang}/products` },
          { name: product.name[lang], path: `/${lang}/products/${slug}` },
        ])}
      />
    </>
  );
}
