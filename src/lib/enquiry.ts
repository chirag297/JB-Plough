import { enquiryTypes, type EnquiryType } from "./whatsapp";

/** Fields of the enquiry form. Shared by the client form and the API route. */
export type EnquiryInput = {
  fullName: string;
  mobile: string;
  village: string;
  product: string;
  tractorHp: string;
  enquiryType: EnquiryType | "";
  requirements: string;
};

export type EnquiryField = keyof EnquiryInput;
export type EnquiryErrors = Partial<Record<EnquiryField, true>>;

export const OTHER_PRODUCT = "other";

export const emptyEnquiry: EnquiryInput = {
  fullName: "",
  mobile: "",
  village: "",
  product: "",
  tractorHp: "",
  enquiryType: "",
  requirements: "",
};

export const LIMITS = { fullName: 80, village: 80, requirements: 1000, tractorHp: 4 } as const;

/** Accepts 10-digit Indian mobile numbers, with optional +91 / 0 prefix and spaces or dashes. */
export function normaliseMobile(value: string): string | null {
  let digits = value.replace(/[\s\-()]/g, "");
  if (digits.startsWith("+91")) digits = digits.slice(3);
  else if (digits.startsWith("91") && digits.length === 12) digits = digits.slice(2);
  else if (digits.startsWith("0") && digits.length === 11) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export function validateEnquiry(input: EnquiryInput, productSlugs: string[]): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = input.fullName.trim();
  if (name.length < 2 || name.length > LIMITS.fullName) errors.fullName = true;
  if (!normaliseMobile(input.mobile)) errors.mobile = true;
  const village = input.village.trim();
  if (village.length < 2 || village.length > LIMITS.village) errors.village = true;
  if (!input.product || ![...productSlugs, OTHER_PRODUCT].includes(input.product)) errors.product = true;
  if (!input.enquiryType || !enquiryTypes.includes(input.enquiryType)) errors.enquiryType = true;
  const hp = input.tractorHp.trim();
  if (hp && !/^\d{1,3}$/.test(hp)) errors.tractorHp = true;
  if (input.requirements.length > LIMITS.requirements) errors.requirements = true;
  return errors;
}

/** Coerces unknown JSON into an EnquiryInput with string fields only. */
export function coerceEnquiry(raw: unknown): EnquiryInput {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const s = (k: string) => (typeof r[k] === "string" ? (r[k] as string) : "");
  return {
    fullName: s("fullName"),
    mobile: s("mobile"),
    village: s("village"),
    product: s("product"),
    tractorHp: s("tractorHp"),
    enquiryType: s("enquiryType") as EnquiryInput["enquiryType"],
    requirements: s("requirements"),
  };
}
