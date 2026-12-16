import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/lib/routes";
import { TrackedLink } from "../contact-actions";
import { ProductStage } from "../product/product-stage";
import { ButtonLink, buttonClass } from "../ui/button";

export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { hero, actions } = dict;
  const plough = products[0];

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line bg-white">
      <div className="container-page grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1fr_1.08fr] lg:gap-14 lg:py-20">
        <div>
          <p className="eyebrow animate-slide-left">{hero.eyebrow}</p>
          <h1
            id="hero-title"
            className="mt-5 animate-slide-left text-[2.6rem] [animation-delay:90ms] leading-[1.02] font-semibold tracking-[-0.015em] sm:text-6xl lg:text-[4.1rem]"
          >
            {hero.title}
          </h1>
          <p className="mt-6 max-w-xl animate-slide-left text-lg [animation-delay:180ms] leading-relaxed text-muted sm:text-xl">{hero.body}</p>

          <div className="mt-8 flex animate-slide-left flex-col gap-3 [animation-delay:270ms] sm:flex-row">
            <TrackedLink
              href={routes.enquiry(lang, { type: "quote" })}
              event="quote_request"
              params={{ location: "hero" }}
              className={buttonClass("primary", "lg")}
            >
              {actions.getPriceQuote}
              <ArrowRight aria-hidden className="size-5" />
            </TrackedLink>
            <ButtonLink href={routes.products(lang)} variant="outline" size="lg">
              {actions.exploreProducts}
            </ButtonLink>
          </div>

          <dl className="mt-10 grid gap-5 border-t border-line pt-7 sm:grid-cols-3 sm:gap-6">
            {hero.facts.map((f, i) => (
              <div
                key={f.title}
                style={{ animationDelay: `${450 + i * 110}ms` }}
                className="animate-rise sm:border-l sm:border-line sm:pl-5 sm:first:border-l-0 sm:first:pl-0">
                <dt className="font-heading text-[1.05rem] font-semibold text-navy">{f.title}</dt>
                <dd className="mt-1 text-[0.92rem] leading-snug text-muted">{f.body}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="animate-slide-right [animation-delay:120ms]">
          <ProductStage
            image={plough.images[0]}
            lang={lang}
            priority
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="aspect-[1/1] w-full sm:aspect-[5/4] lg:aspect-[1/1]"
            padding="p-6 sm:p-10 lg:p-12"
          >
            {/* Technical crop marks */}
            <span aria-hidden className="absolute top-4 left-4 h-6 w-6 origin-top-left animate-draw border-t-2 border-l-2 border-orange [animation-delay:750ms]" />
            <span aria-hidden className="absolute right-4 bottom-4 h-6 w-6 origin-bottom-right animate-draw border-r-2 border-b-2 border-orange [animation-delay:850ms]" />
            <p className="absolute bottom-4 left-4 animate-slide-left bg-navy [animation-delay:900ms] px-3 py-1.5 font-heading text-sm font-semibold tracking-wide text-white">
              {hero.imageCaption}
            </p>
          </ProductStage>
        </div>
      </div>
    </section>
  );
}
