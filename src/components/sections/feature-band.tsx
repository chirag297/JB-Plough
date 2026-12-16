import Image from "next/image";
import { Check } from "lucide-react";
import { products } from "@/data/products";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/lib/routes";
import { ButtonLink } from "../ui/button";
import { SectionHeading } from "./section-heading";
import { reveal } from "@/lib/reveal";

/** Dark band explaining the reversible plough, using the photo taken on a black background. */
export function FeatureBand({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.feature;
  const plough = products[0];
  const img = plough.images.find((i) => i.stage === "dark") ?? plough.images[0];
  return (
    <section aria-labelledby="feature-title" className="overflow-hidden bg-black text-white">
      <div className="container-page grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="relative aspect-[3/2] w-full" {...reveal("left")}>
          <div className="scroll-drift absolute inset-0">
          <Image src={img.src} alt={img.alt[lang]} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-contain" />
          </div>
        </div>
        <div {...reveal("right", 120)}>
          <SectionHeading id="feature-title" tone="light" eyebrow={t.eyebrow} title={t.title} />
          <p className="mt-5 text-lg leading-relaxed text-white/75">{t.body}</p>
          <ul className="mt-7 grid gap-3">
            {t.points.map((p) => (
              <li key={p} className="flex gap-3 border-t border-white/15 pt-3 text-[1.02rem]">
                <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-orange" />
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-white/55">{t.note}</p>
          <ButtonLink href={routes.product(lang, plough.slug)} variant="outline-light" className="mt-7">
            {dict.actions.viewDetails}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
