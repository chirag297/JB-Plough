import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";
import { EnquirySection } from "@/components/sections/enquiry-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { SpeakPanel } from "@/components/contact/speak-panel";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata({ lang, path: "/contact", title: d.meta.contactTitle, description: d.meta.contactDescription });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <>
      <section className="border-b border-line bg-mist py-12 sm:py-16">
        <div className="container-page">
          <SectionHeading as="h1" eyebrow={dict.contact.eyebrow} title={dict.contact.title} body={dict.contact.body} />
        </div>
      </section>
      <EnquirySection lang={lang} dict={dict} readQuery aside={<SpeakPanel lang={lang} dict={dict} />} />
    </>
  );
}
