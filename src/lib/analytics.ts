"use client";

export type AnalyticsEvent =
  | "whatsapp_click"
  | "phone_click"
  | "quote_request"
  | "email_enquiry_submit"
  | "product_view"
  | "directions_click";

type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void;

/** Sends an event to Google Analytics when it is configured. Safe to call anywhere on the client. */
export function track(event: AnalyticsEvent, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") gtag("event", event, params);
}
