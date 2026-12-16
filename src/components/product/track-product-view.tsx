"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

export function TrackProductView({ slug, lang }: { slug: string; lang: string }) {
  useEffect(() => {
    track("product_view", { product: slug, language: lang });
  }, [slug, lang]);
  return null;
}
