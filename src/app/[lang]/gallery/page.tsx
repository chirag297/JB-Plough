import { notFound } from "next/navigation";
import { galleryImages } from "@/data/products";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/sections/section-heading";
import { GalleryGrid } from "@/components/gallery/gallery-grid";

export async function generateMetadata({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata({ lang, path: "/gallery", title: d.meta.galleryTitle, description: d.meta.galleryDescription });
}

export default async function GalleryPage({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const images = galleryImages();
  return (
    <section className="py-14 sm:py-20">
      <div className="container-page">
        <SectionHeading as="h1" eyebrow={dict.galleryPage.eyebrow} title={dict.galleryPage.title} body={dict.galleryPage.body} />
        <div className="mt-10 sm:mt-12">
          <GalleryGrid images={images} lang={lang} labels={dict.lightbox} />
        </div>
        {images.some((i) => i.lowRes) && <p className="mt-6 text-sm text-muted">{dict.galleryPage.lowResNote}</p>}
      </div>
    </section>
  );
}
