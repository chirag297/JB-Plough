"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail, MessageCircle } from "lucide-react";
import { business } from "@/config/business";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { track } from "@/lib/analytics";
import {
  emptyEnquiry,
  LIMITS,
  normaliseMobile,
  OTHER_PRODUCT,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryInput,
} from "@/lib/enquiry";
import { buildWhatsAppMessage, enquiryTypes, isWhatsAppConfigured, whatsAppHref, type EnquiryType } from "@/lib/whatsapp";
import { buttonClass } from "../ui/button";

type ProductOption = { slug: string; name: string; enquiryName: string };
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success" }
  | { kind: "error"; reason: "generic" | "rateLimit" | "notConfigured" | "invalid" };

const FIELD_ORDER: EnquiryField[] = ["fullName", "mobile", "village", "product", "tractorHp", "enquiryType", "requirements"];

export function EnquiryForm({
  lang,
  labels,
  products,
  defaultProduct,
  defaultType,
  privacyHref,
  idPrefix = "enquiry",
}: {
  lang: Locale;
  labels: Dictionary["form"];
  products: ProductOption[];
  defaultProduct?: string;
  defaultType?: EnquiryType;
  privacyHref: string;
  idPrefix?: string;
}) {
  const productSlugs = products.map((p) => p.slug);
  const [values, setValues] = useState<EnquiryInput>(() => ({
    ...emptyEnquiry,
    product: defaultProduct && productSlugs.includes(defaultProduct) ? defaultProduct : "",
    enquiryType: defaultType && enquiryTypes.includes(defaultType) ? defaultType : "",
  }));
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [showSummary, setShowSummary] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [honeypot, setHoneypot] = useState("");
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();
  const fid = (f: string) => `${idPrefix}-${f}-${uid}`;
  const waReady = isWhatsAppConfigured();

  const set = (field: EnquiryField) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    if (!startedAt.current) startedAt.current = Date.now();
    const value = e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
    if (status.kind === "error" || status.kind === "success") setStatus({ kind: "idle" });
  };

  const validate = (): boolean => {
    const found = validateEnquiry(values, productSlugs);
    setErrors(found);
    const first = FIELD_ORDER.find((f) => found[f]);
    setShowSummary(Boolean(first));
    if (first) {
      document.getElementById(fid(first))?.focus();
      return false;
    }
    return true;
  };

  const productLabel = (slug: string) => {
    if (slug === OTHER_PRODUCT) return labels.productOther;
    const p = products.find((x) => x.slug === slug);
    return p ? p.name : "";
  };

  const sendWhatsApp = () => {
    if (!validate()) return;
    const type = values.enquiryType as EnquiryType;
    const message = buildWhatsAppMessage({
      lang,
      type,
      product: values.product === OTHER_PRODUCT ? undefined : productLabel(values.product),
      details: {
        name: values.fullName,
        mobile: normaliseMobile(values.mobile) ?? values.mobile,
        village: values.village,
        tractorHp: values.tractorHp,
        typeLabel: labels.types[type],
        requirements: values.requirements,
      },
    });
    const href = whatsAppHref(message);
    if (!href) return;
    track("whatsapp_click", { location: "enquiry_form", enquiry_type: type, product: values.product, language: lang });
    track("quote_request", { location: "enquiry_form", via: "whatsapp", enquiry_type: type, product: values.product });
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const submitEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status.kind === "sending") return;
    if (!validate()) return;
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          lang,
          company: honeypot,
          elapsedMs: startedAt.current ? Date.now() - startedAt.current : 0,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; fields?: EnquiryErrors };
      if (res.ok && data.ok) {
        setStatus({ kind: "success" });
        track("email_enquiry_submit", { enquiry_type: values.enquiryType, product: values.product, language: lang });
        setValues((v) => ({ ...emptyEnquiry, product: v.product, enquiryType: v.enquiryType }));
        startedAt.current = 0;
        return;
      }
      if (res.status === 429) return setStatus({ kind: "error", reason: "rateLimit" });
      if (data.code === "not_configured") return setStatus({ kind: "error", reason: "notConfigured" });
      if (res.status === 400 && data.fields) {
        setErrors(data.fields);
        setShowSummary(true);
        return setStatus({ kind: "error", reason: "invalid" });
      }
      setStatus({ kind: "error", reason: "generic" });
    } catch {
      setStatus({ kind: "error", reason: "generic" });
    }
  };

  const mailtoHref = () => {
    const type = (values.enquiryType || "general") as EnquiryType;
    const p = values.product && values.product !== OTHER_PRODUCT ? productLabel(values.product) : undefined;
    const body = buildWhatsAppMessage({
      lang,
      type,
      product: p,
      details: {
        name: values.fullName,
        mobile: values.mobile,
        village: values.village,
        tractorHp: values.tractorHp,
        typeLabel: values.enquiryType ? labels.types[type] : undefined,
        requirements: values.requirements,
      },
    });
    return `mailto:${business.email}?subject=${encodeURIComponent(`Website enquiry – ${p ?? "JB Plough"}`)}&body=${encodeURIComponent(body)}`;
  };

  const inputCls = (f: EnquiryField) =>
    `mt-2 block w-full min-h-[3.25rem] rounded-xs border bg-white px-4 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-navy focus:outline-none focus-visible:outline-3 focus-visible:outline-orange ${
      errors[f] ? "border-red-600 bg-red-50/40" : "border-line hover:border-muted/50"
    }`;
  const labelCls = "block text-[0.95rem] font-semibold text-navy";
  const errorText = (f: EnquiryField, msg: string) =>
    errors[f] ? (
      <p id={`${fid(f)}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-700">
        <AlertCircle aria-hidden className="size-4 shrink-0" />
        {msg}
      </p>
    ) : null;
  const a11y = (f: EnquiryField, hint?: string) => ({
    id: fid(f),
    name: f,
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": [errors[f] ? `${fid(f)}-error` : "", hint ?? ""].filter(Boolean).join(" ") || undefined,
  });
  const req = <span aria-hidden className="text-orange-600"> *</span>;
  const opt = <span className="font-normal text-muted"> ({labels.optional})</span>;
  const sending = status.kind === "sending";

  return (
    <form ref={formRef} noValidate onSubmit={submitEmail} className="grid gap-5" aria-busy={sending}>
      {showSummary && Object.values(errors).some(Boolean) && (
        <div role="alert" className="flex items-start gap-3 border-l-4 border-red-600 bg-red-50 px-4 py-3 text-[0.95rem] text-red-800">
          <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0" />
          {labels.errors.summary}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={fid("fullName")} className={labelCls}>
            {labels.fullName}
            {req}
          </label>
          <input
            {...a11y("fullName")}
            type="text"
            autoComplete="name"
            required
            maxLength={LIMITS.fullName}
            value={values.fullName}
            onChange={set("fullName")}
            className={inputCls("fullName")}
          />
          {errorText("fullName", labels.errors.fullName)}
        </div>
        <div>
          <label htmlFor={fid("mobile")} className={labelCls}>
            {labels.mobile}
            {req}
          </label>
          <input
            {...a11y("mobile", `${fid("mobile")}-hint`)}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            required
            maxLength={16}
            value={values.mobile}
            onChange={set("mobile")}
            className={inputCls("mobile")}
          />
          <p id={`${fid("mobile")}-hint`} className="mt-1.5 text-sm text-muted">
            {labels.mobileHint}
          </p>
          {errorText("mobile", labels.errors.mobile)}
        </div>
        <div>
          <label htmlFor={fid("village")} className={labelCls}>
            {labels.village}
            {req}
          </label>
          <input
            {...a11y("village")}
            type="text"
            autoComplete="address-level2"
            required
            maxLength={LIMITS.village}
            value={values.village}
            onChange={set("village")}
            className={inputCls("village")}
          />
          {errorText("village", labels.errors.village)}
        </div>
        <div>
          <label htmlFor={fid("tractorHp")} className={labelCls}>
            {labels.tractorHp}
            {opt}
          </label>
          <input
            {...a11y("tractorHp")}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={LIMITS.tractorHp}
            value={values.tractorHp}
            onChange={set("tractorHp")}
            className={inputCls("tractorHp")}
          />
          {errorText("tractorHp", labels.errors.tractorHp)}
        </div>
        <div>
          <label htmlFor={fid("product")} className={labelCls}>
            {labels.product}
            {req}
          </label>
          <select {...a11y("product")} required value={values.product} onChange={set("product")} className={inputCls("product")}>
            <option value="">{labels.productPlaceholder}</option>
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
            <option value={OTHER_PRODUCT}>{labels.productOther}</option>
          </select>
          {errorText("product", labels.errors.product)}
        </div>
        <div>
          <label htmlFor={fid("enquiryType")} className={labelCls}>
            {labels.enquiryType}
            {req}
          </label>
          <select
            {...a11y("enquiryType")}
            required
            value={values.enquiryType}
            onChange={set("enquiryType")}
            className={inputCls("enquiryType")}
          >
            <option value="">—</option>
            {enquiryTypes.map((t) => (
              <option key={t} value={t}>
                {labels.types[t]}
              </option>
            ))}
          </select>
          {errorText("enquiryType", labels.errors.enquiryType)}
        </div>
      </div>

      <div>
        <label htmlFor={fid("requirements")} className={labelCls}>
          {labels.requirements}
          {opt}
        </label>
        <textarea
          {...a11y("requirements")}
          rows={4}
          maxLength={LIMITS.requirements}
          placeholder={labels.requirementsPlaceholder}
          value={values.requirements}
          onChange={set("requirements")}
          className={`${inputCls("requirements")} py-3`}
        />
      </div>

      {/* Spam trap: hidden from people and assistive technology; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={fid("company")}>Company</label>
        <input id={fid("company")} type="text" name="company" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={sendWhatsApp}
          disabled={!waReady || sending}
          aria-describedby={!waReady ? `${fid("wa")}-note` : undefined}
          className={buttonClass("whatsapp", "lg", "w-full")}
        >
          <MessageCircle aria-hidden className="size-5" />
          {labels.sendWhatsApp}
        </button>
        <button type="submit" disabled={sending} className={buttonClass("navy", "lg", "w-full")}>
          {sending ? <Loader2 aria-hidden className="size-5 animate-spin" /> : <Mail aria-hidden className="size-5" />}
          {sending ? labels.sending : labels.sendEmail}
        </button>
      </div>
      {!waReady && (
        <p id={`${fid("wa")}-note`} className="-mt-1 text-sm text-muted">
          {labels.whatsAppUnavailable}
        </p>
      )}

      <div aria-live="polite" role="status">
        {status.kind === "success" && (
          <div className="flex items-start gap-3 border-l-4 border-whatsapp bg-emerald-50 px-4 py-3 text-[0.95rem] text-emerald-900">
            <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0" />
            {labels.success}
          </div>
        )}
        {status.kind === "error" && status.reason !== "invalid" && (
          <div className="flex items-start gap-3 border-l-4 border-red-600 bg-red-50 px-4 py-3 text-[0.95rem] text-red-800">
            <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0" />
            <div>
              <p>
                {status.reason === "rateLimit"
                  ? labels.errorRateLimit
                  : status.reason === "notConfigured"
                    ? labels.errorNotConfigured
                    : labels.errorGeneric}
              </p>
              {business.email && status.reason !== "rateLimit" && (
                <a href={mailtoHref()} className="mt-2 inline-flex min-h-10 items-center font-semibold text-navy underline underline-offset-4">
                  {labels.mailtoFallback}
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      <p className="text-sm text-muted">
        <Link href={privacyHref} className="underline underline-offset-4 hover:text-navy">
          {labels.privacy}
        </Link>
      </p>
    </form>
  );
}
