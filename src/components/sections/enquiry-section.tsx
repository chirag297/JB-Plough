import { Suspense } from "react";
import { products } from "@/data/products";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/lib/routes";
import type { EnquiryType } from "@/lib/whatsapp";
import { EnquiryForm } from "../enquiry/enquiry-form";
import { EnquiryFormFromQuery } from "../enquiry/enquiry-form-from-query";
import { LocationCard } from "../contact/location-card";
import { SectionHeading } from "./section-heading";
import { reveal } from "@/lib/reveal";

/** Enquiry form beside the workshop location. */
export function EnquirySection({
  lang,
  dict,
  title,
  body,
  defaultProduct,
  defaultType,
  readQuery,
  aside,
}: {
  lang: Locale;
  dict: Dictionary;
  title?: string;
  body?: string;
  defaultProduct?: string;
  defaultType?: EnquiryType;
  /** Pre-fill from ?type=&product= (contact page). */
  readQuery?: boolean;
  aside?: React.ReactNode;
}) {
  const options = products.map((p) => ({ slug: p.slug, name: p.name[lang], enquiryName: p.enquiryName }));
  const formProps = {
    lang,
    labels: dict.form,
    products: options,
    defaultProduct,
    defaultType,
    privacyHref: routes.privacy(lang),
  };
  return (
    <section id="enquiry" aria-labelledby="enquiry-title" className="scroll-mt-28 py-16 sm:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <div>
          <SectionHeading id="enquiry-title" eyebrow={dict.contact.eyebrow} title={title ?? dict.form.title} body={body ?? dict.form.body} />
          <div className="mt-10" {...reveal("up", 100)}>
            {readQuery ? (
              <Suspense fallback={<EnquiryForm {...formProps} />}>
                <EnquiryFormFromQuery {...formProps} />
              </Suspense>
            ) : (
              <EnquiryForm {...formProps} />
            )}
          </div>
        </div>
        <div className="grid content-start gap-6" {...reveal("right", 200)}>
          {aside}
          <LocationCard dict={dict} location="enquiry_section" />
        </div>
      </div>
    </section>
  );
}
