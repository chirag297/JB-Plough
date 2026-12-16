"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { business, primaryPhone } from "@/config/business";
import type { Locale } from "@/i18n/config";
import { track, type AnalyticsEvent } from "@/lib/analytics";
import { routes } from "@/lib/routes";
import { buildWhatsAppMessage, whatsAppHref, type EnquiryType } from "@/lib/whatsapp";
import { buttonClass, type ButtonSize, type ButtonVariant } from "./ui/button";

type Common = {
  lang: Locale;
  label: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  /** Overrides the default button styling completely. */
  unstyled?: boolean;
  icon?: boolean;
  ariaLabel?: string;
};

/**
 * Opens WhatsApp with a pre-written, URL-encoded message.
 * Until a WhatsApp number is configured it links to the enquiry form instead.
 */
export function WhatsAppButton({
  lang,
  label,
  type,
  productName,
  productSlug,
  variant = "whatsapp",
  size,
  className = "",
  unstyled,
  icon = true,
  ariaLabel,
  location,
}: Common & { type: EnquiryType; productName?: string; productSlug?: string; location: string }) {
  const href = whatsAppHref(buildWhatsAppMessage({ lang, type, product: productName }));
  const cls = unstyled ? className : buttonClass(variant, size, className);
  const content = (
    <>
      {icon && <MessageCircle aria-hidden className="size-5 shrink-0" />}
      {label}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
        aria-label={ariaLabel}
        onClick={() => track("whatsapp_click", { enquiry_type: type, product: productSlug, location, language: lang })}
      >
        {content}
      </a>
    );
  }
  return (
    <Link
      href={routes.enquiry(lang, { type, product: productSlug })}
      className={cls}
      aria-label={ariaLabel}
      onClick={() => track("quote_request", { enquiry_type: type, product: productSlug, location, via: "form" })}
    >
      {content}
    </Link>
  );
}

/** Click-to-call. Until a phone number is configured it links to the contact page. */
export function CallButton({
  lang,
  label,
  variant = "navy",
  size,
  className = "",
  unstyled,
  icon = true,
  ariaLabel,
  location,
}: Common & { location: string }) {
  const phone = primaryPhone();
  const cls = unstyled ? className : buttonClass(variant, size, className);
  const content = (
    <>
      {icon && <Phone aria-hidden className="size-5 shrink-0" />}
      {label}
    </>
  );
  if (phone) {
    return (
      <a
        href={`tel:+${phone.number}`}
        className={cls}
        aria-label={ariaLabel}
        onClick={() => track("phone_click", { location, line: phone.label.en })}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={routes.contact(lang)} className={cls} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}

/**
 * Email enquiry. Opens the visitor's email app with a pre-filled message when a public
 * email is configured; otherwise goes to the on-site enquiry form (which submits via the API).
 */
export function EmailEnquiryButton({
  lang,
  label,
  productName,
  productSlug,
  variant = "outline",
  size,
  className = "",
  icon = true,
  location,
}: Common & { productName?: string; productSlug?: string; location: string }) {
  const cls = buttonClass(variant, size, className);
  const content = (
    <>
      {icon && <Mail aria-hidden className="size-5 shrink-0" />}
      {label}
    </>
  );
  if (business.email) {
    const subject = `Enquiry: ${productName ?? "Agricultural implements"} – JB Plough website`;
    const body = buildWhatsAppMessage({ lang, type: "quote", product: productName });
    return (
      <a
        href={`mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}
        className={cls}
        onClick={() => track("quote_request", { location, product: productSlug, via: "mailto" })}
      >
        {content}
      </a>
    );
  }
  return (
    <Link
      href={routes.enquiry(lang, { type: "quote", product: productSlug })}
      className={cls}
      onClick={() => track("quote_request", { location, product: productSlug, via: "form" })}
    >
      {content}
    </Link>
  );
}

/** Internal or external link that records an analytics event when clicked. */
export function TrackedLink({
  href,
  event,
  params,
  className,
  children,
  external,
  ariaLabel,
}: {
  href: string;
  event: AnalyticsEvent;
  params?: Record<string, string | undefined>;
  className?: string;
  children: ReactNode;
  external?: boolean;
  ariaLabel?: string;
}) {
  const onClick = () => track(event, params);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
