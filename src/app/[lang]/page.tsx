import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { galleryImages } from "@/data/products";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/motion/marquee";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { ProcessSteps } from "@/components/sections/process-steps";
import { FeatureBand } from "@/components/sections/feature-band";
import { SubsidyBand } from "@/components/sections/subsidy-band";
import { EnquirySection } from "@/components/sections/enquiry-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { ButtonLink } from "@/components/ui/button";
import { reveal } from "@/lib/reveal";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata({ lang, path: "", title: d.meta.homeTitle, description: d.meta.homeDescription });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <Hero lang={lang} dict={dict} />
      <Marquee items={dict.marquee.items} label={dict.marquee.label} />
      <ProductShowcase lang={lang} dict={dict} />
      <FeatureBand lang={lang} dict={dict} />
      <ProcessSteps dict={dict} />

      <section aria-labelledby="gallery-preview-title" className="py-16 sm:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading id="gallery-preview-title" eyebrow={dict.galleryPage.eyebrow} title={dict.galleryPage.previewTitle} />
            <ButtonLink href={routes.gallery(lang)} variant="outline" className="shrink-0 self-start md:self-auto" {...reveal("right", 150)}>
              {dict.actions.viewAllPhotos}
              <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
          </div>
          <div className="mt-10">
            <GalleryGrid images={galleryImages()} lang={lang} labels={dict.lightbox} limit={3} />
          </div>
        </div>
      </section>

      <SubsidyBand lang={lang} dict={dict} />
      <EnquirySection lang={lang} dict={dict} />
    </>
  );
}
