import { business } from "@/config/business";
import type { Locale } from "@/i18n/config";

export type EnquiryType = "quote" | "specs" | "subsidy" | "dealer" | "general";
export const enquiryTypes: EnquiryType[] = ["quote", "specs", "subsidy", "dealer", "general"];

const templates = {
  en: {
    greeting: "Hello JB Plough,",
    thanks: "Thank you.",
    quote: (p?: string) =>
      p
        ? `I am interested in your ${p}. Please share the price, technical specifications, suitable tractor HP, availability and applicable subsidy information.`
        : "I am interested in your agricultural implements. Please share the price, technical specifications, suitable tractor HP, availability and applicable subsidy information.",
    specs: (p?: string) =>
      p
        ? `Please share the technical specifications and suitable tractor HP for your ${p}.`
        : "Please share the technical specifications and suitable tractor HP for your implements.",
    subsidy: (p?: string) =>
      p
        ? `I would like to know about agricultural equipment subsidy schemes that may apply to your ${p}. Please share the details and documents required.`
        : "I would like to know about agricultural equipment subsidy schemes that may apply to your implements. Please share the details and documents required.",
    dealer: () =>
      "I am interested in becoming a dealer for your agricultural implements. Please share dealer terms, pricing and availability.",
    general: () =>
      "I would like to know more about your agricultural implements. Please share details of your products and prices.",
    fields: {
      name: "Name",
      mobile: "Mobile",
      village: "Village / City",
      product: "Product",
      tractorHp: "Tractor HP",
      type: "Enquiry type",
      requirements: "Requirements",
    },
  },
  gu: {
    greeting: "નમસ્તે JB Plough,",
    thanks: "આભાર.",
    quote: (p?: string) =>
      `મને તમારા ${p ?? "ખેતીના ઓજારો"} વિશે માહિતી જોઈએ છે. કૃપા કરીને કિંમત, ટ્રેક્ટર HP, ટેક્નિકલ વિગતો, ઉપલબ્ધતા અને સબસિડી અંગે માહિતી આપશો.`,
    specs: (p?: string) =>
      `કૃપા કરીને તમારા ${p ?? "ઓજારો"} ની ટેક્નિકલ વિગતો અને યોગ્ય ટ્રેક્ટર HP જણાવશો.`,
    subsidy: (p?: string) =>
      `મને તમારા ${p ?? "ઓજારો"} પર લાગુ પડી શકે તેવી ખેતીના ઓજારોની સબસિડી યોજનાઓ વિશે માહિતી જોઈએ છે. કૃપા કરીને વિગતો અને જરૂરી દસ્તાવેજો જણાવશો.`,
    dealer: () =>
      "મને તમારા ખેતીના ઓજારોની ડીલરશીપમાં રસ છે. કૃપા કરીને ડીલરની શરતો, ભાવ અને ઉપલબ્ધતા જણાવશો.",
    general: () => "મને તમારા ખેતીના ઓજારો વિશે વધુ માહિતી જોઈએ છે. કૃપા કરીને પ્રોડક્ટ્સ અને ભાવની વિગતો આપશો.",
    fields: {
      name: "નામ",
      mobile: "મોબાઇલ",
      village: "ગામ / શહેર",
      product: "પ્રોડક્ટ",
      tractorHp: "ટ્રેક્ટર HP",
      type: "પૂછપરછનો પ્રકાર",
      requirements: "જરૂરિયાત",
    },
  },
} as const;

export type EnquiryDetails = {
  name?: string;
  mobile?: string;
  village?: string;
  tractorHp?: string;
  typeLabel?: string;
  requirements?: string;
};

/** Builds the pre-written WhatsApp message for an enquiry type, product and language. */
export function buildWhatsAppMessage(opts: {
  lang: Locale;
  type: EnquiryType;
  product?: string;
  details?: EnquiryDetails;
}): string {
  const t = templates[opts.lang];
  const lines: string[] = [t.greeting, "", t[opts.type](opts.product)];

  const d = opts.details;
  if (d) {
    const rows: [string, string | undefined][] = [
      [t.fields.name, d.name],
      [t.fields.mobile, d.mobile],
      [t.fields.village, d.village],
      [t.fields.product, opts.product],
      [t.fields.tractorHp, d.tractorHp],
      [t.fields.type, d.typeLabel],
      [t.fields.requirements, d.requirements],
    ];
    const filled = rows.filter(([, v]) => v && v.trim());
    if (filled.length) {
      lines.push("", ...filled.map(([k, v]) => `${k}: ${v!.trim()}`));
    }
  }

  lines.push("", t.thanks);
  return lines.join("\n");
}

export const isWhatsAppConfigured = () => business.whatsappNumber.length >= 10;

/** Returns a wa.me link, or null when no WhatsApp number is configured yet. */
export function whatsAppHref(message: string): string | null {
  if (!isWhatsAppConfigured()) return null;
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
