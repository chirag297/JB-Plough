/**
 * Central business configuration: the single place to change contact details.
 * Every Call / WhatsApp / Email button and the structured data read from here.
 *
 * If a value is emptied:
 *  - Call and WhatsApp buttons take the visitor to the enquiry form instead.
 *  - The enquiry form's "Send via WhatsApp" action is disabled with a note.
 */

export type PhoneContact = {
  /** Public label shown next to the number (person or desk name). */
  label: Record<"en" | "gu", string>;
  /** International format, digits only, e.g. "919800000000". */
  number: string;
};

// NEXT_PUBLIC_* values must be read with literal `process.env.NAME` access so
// Next.js can inline them into client bundles.
const clean = (value: string | undefined) => (value ?? "").trim();

export const business = {
  brandName: "JB Plough",
  tagline: "Hydraulic Reversible Plough & Disc Plough",

  /**
   * Public site URL used for canonical links, Open Graph and the sitemap.
   * Set NEXT_PUBLIC_SITE_URL to the final domain. On Vercel the production URL is used automatically.
   */
  siteUrl: (
    clean(process.env.NEXT_PUBLIC_SITE_URL) ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
  ).replace(/\/$/, ""),

  address: {
    street: "Muli–Sara Highway",
    locality: "Sarla",
    taluka: "Muli",
    district: "Surendranagar",
    state: "Gujarat",
    country: "India",
    countryCode: "IN",
  },

  /** Verified: resolved from the supplied Google Maps link (business listing). */
  geo: { latitude: 22.7328408, longitude: 71.3735287 },
  mapsUrl: "https://maps.app.goo.gl/r5MeT7AA9PCU64gbA",

  /** Owner shown on the Contact and About pages (approved by the business). */
  owner: { en: "Hitesh Mistry", gu: "હિતેશ મિસ્ત્રી" },

  /**
   * WhatsApp number for enquiries, digits only with country code.
   * NEXT_PUBLIC_WHATSAPP_NUMBER overrides it.
   */
  whatsappNumber: (clean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) || "919574544309").replace(/\D/g, ""),

  /** Click-to-call numbers. The first one is used by the Call buttons. */
  phones: [{ label: { en: "Hitesh Mistry", gu: "હિતેશ મિસ્ત્રી" }, number: "919574544309" }] as PhoneContact[],

  /** Public enquiry email. NEXT_PUBLIC_CONTACT_EMAIL overrides it. */
  email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL) || "hiteshmistry1023@gmail.com",

  /** Google Analytics 4 measurement ID, e.g. "G-XXXXXXX". */
  gaMeasurementId: clean(process.env.NEXT_PUBLIC_GA_ID),
} as const;

export const primaryPhone = (): PhoneContact | undefined => business.phones[0];

export const mapEmbedUrl = `https://maps.google.com/maps?q=${business.geo.latitude},${business.geo.longitude}&z=15&output=embed`;

/** "919574544309" -> "+91 95745 44309" */
export const formatPhone = (digits: string) =>
  digits.length === 12 && digits.startsWith("91") ? `+91 ${digits.slice(2, 7)} ${digits.slice(7)}` : `+${digits}`;
