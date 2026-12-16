import Link from "next/link";
import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import { business, formatPhone } from "@/config/business";
import { products } from "@/data/products";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/lib/routes";
import { TrackedLink } from "../contact-actions";
import { Wordmark } from "../wordmark";
import { CopyrightYear } from "./copyright-year";

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { footer, nav, actions, brand } = dict;

  const quick = [
    { href: routes.home(lang), label: nav.home },
    { href: routes.products(lang), label: nav.products },
    { href: routes.about(lang), label: nav.about },
    { href: routes.gallery(lang), label: nav.gallery },
    { href: routes.contact(lang), label: nav.contact },
  ];

  const heading = "font-heading text-sm font-semibold tracking-[0.14em] text-orange uppercase";
  const link = "inline-flex min-h-10 items-center text-white/75 transition-colors hover:text-white";

  return (
    <footer className="bg-navy-900 pb-24 text-white lg:pb-0">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Wordmark tone="light" descriptor={brand.descriptor} />
          <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed text-white/70">{footer.about}</p>
        </div>

        <nav aria-labelledby="footer-quick">
          <h2 id="footer-quick" className={heading}>
            {footer.quickLinks}
          </h2>
          <ul className="mt-4">
            {quick.map((q) => (
              <li key={q.href}>
                <Link href={q.href} className={link}>
                  {q.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-products">
          <h2 id="footer-products" className={heading}>
            {footer.products}
          </h2>
          <ul className="mt-4">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={routes.product(lang, p.slug)} className={link}>
                  {p.name[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>{footer.contact}</h2>
          <address className="mt-4 flex gap-3 text-[0.95rem] leading-relaxed text-white/75 not-italic">
            <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-orange" />
            <span>
              {brand.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </address>
          {business.phones.map((ph) => (
            <TrackedLink
              key={ph.number}
              href={`tel:+${ph.number}`}
              event="phone_click"
              params={{ location: "footer", line: ph.label.en }}
              className="mt-3 flex min-h-10 items-center gap-3 text-[0.95rem] text-white/85 tabular-nums hover:text-white"
            >
              <Phone aria-hidden className="size-4 shrink-0 text-orange" />
              {formatPhone(ph.number)}
              <span className="text-white/55">· {ph.label[lang]}</span>
            </TrackedLink>
          ))}
          {business.email && (
            <TrackedLink
              href={`mailto:${business.email}`}
              event="quote_request"
              params={{ location: "footer", via: "mailto" }}
              className="flex min-h-10 items-center gap-3 text-[0.95rem] break-all text-white/85 hover:text-white"
            >
              <Mail aria-hidden className="size-4 shrink-0 text-orange" />
              {business.email}
            </TrackedLink>
          )}
          <TrackedLink
            href={business.mapsUrl}
            external
            event="directions_click"
            params={{ location: "footer" }}
            className="mt-4 inline-flex min-h-11 items-center gap-2 font-heading font-semibold text-orange hover:text-white"
          >
            <Navigation aria-hidden className="size-4" />
            {actions.getDirections}
          </TrackedLink>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYear /> {business.brandName}. {footer.rights}
          </p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>{footer.subsidyNote}</span>
            <Link href={routes.privacy(lang)} className="inline-flex min-h-10 items-center text-white/75 underline-offset-4 hover:text-white hover:underline">
              {footer.privacy}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
