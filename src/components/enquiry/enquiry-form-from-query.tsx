"use client";

import { useSearchParams } from "next/navigation";
import type { ComponentProps } from "react";
import type { EnquiryType } from "@/lib/whatsapp";
import { EnquiryForm } from "./enquiry-form";

/** Enquiry form pre-filled from ?type=&product= in the URL (links from product pages and CTAs). */
export function EnquiryFormFromQuery(props: ComponentProps<typeof EnquiryForm>) {
  const params = useSearchParams();
  const type = (params.get("type") ?? undefined) as EnquiryType | undefined;
  const product = params.get("product") ?? undefined;
  // `key` remounts the form when the query changes so the new defaults apply.
  return (
    <EnquiryForm
      key={`${type ?? ""}-${product ?? ""}`}
      {...props}
      defaultType={type ?? props.defaultType}
      defaultProduct={product ?? props.defaultProduct}
    />
  );
}
