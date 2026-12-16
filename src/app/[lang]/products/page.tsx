import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { SubsidyBand } from "@/components/sections/subsidy-band";
import { ProcessSteps } from "@/components/sections/process-steps";
import { JsonLd } from "@/components/json-ld";

export async function generateMetadata({ params }: PageProps<"/[lang]/products">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata({ lang, path: "/products", title: d.meta.productsTitle, description: d.meta.productsDescription });
}

export default async function ProductsPage({ params }: PageProps<"/[lang]/products">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <>
      <ProductShowcase lang={lang} dict={dict} headingAs="h1" />
      <ProcessSteps dict={dict} />
      <SubsidyBand lang={lang} dict={dict} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dict.nav.home, path: `/${lang}` },
          { name: dict.nav.products, path: `/${lang}/products` },
        ])}
      />
    </>
  );
}
