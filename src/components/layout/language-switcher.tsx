"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { locales, localeMeta, type Locale } from "@/i18n/config";
import { stripLocale } from "@/lib/routes";

export function LanguageSwitcher({
  lang,
  label,
  tone = "dark",
}: {
  lang: Locale;
  label: string;
  tone?: "dark" | "light";
}) {
  const pathname = usePathname() ?? `/${lang}`;
  const rest = stripLocale(pathname);
  const idle = tone === "dark" ? "text-navy hover:bg-mist" : "text-white/80 hover:text-white";
  const active = tone === "dark" ? "bg-navy text-white" : "bg-white text-navy";

  return (
    <nav aria-label={label} className="flex items-center gap-1">
      <Languages aria-hidden className={`mr-1 hidden size-4 sm:block ${tone === "dark" ? "text-muted" : "text-white/60"}`} />
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${rest}`}
          hrefLang={localeMeta[l].htmlLang}
          lang={localeMeta[l].htmlLang}
          aria-current={l === lang ? "true" : undefined}
          className={`grid min-h-9 min-w-9 place-items-center rounded-xs px-2 text-sm font-semibold transition-colors ${
            l === lang ? active : idle
          }`}
        >
          <span aria-hidden>{localeMeta[l].short}</span>
          <span className="sr-only">{localeMeta[l].label}</span>
        </Link>
      ))}
    </nav>
  );
}
