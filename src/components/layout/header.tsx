"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MapPin, Menu, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { routes } from "@/lib/routes";
import { track } from "@/lib/analytics";
import { buttonClass } from "../ui/button";
import { Wordmark } from "../wordmark";
import { LanguageSwitcher } from "./language-switcher";

export function Header({
  lang,
  nav,
  brand,
}: {
  lang: Locale;
  nav: Dictionary["nav"];
  brand: Dictionary["brand"];
}) {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Close the mobile menu after navigation (state derived during render, no effect needed).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: routes.home(lang), label: nav.home, exact: true },
    { href: routes.products(lang), label: nav.products },
    { href: routes.about(lang), label: nav.about },
    { href: routes.gallery(lang), label: nav.gallery },
    { href: routes.contact(lang), label: nav.contact },
  ];
  const isActive = (href: string, exact?: boolean) => (exact ? pathname === href : pathname.startsWith(href));
  const quoteHref = routes.enquiry(lang, { type: "quote" });

  return (
    // No backdrop-filter on the header: it would become the containing block for the fixed mobile menu and collapse it.
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-orange focus:px-4 focus:py-2 focus:font-semibold focus:text-navy"
      >
        {nav.skipToContent}
      </a>

      {/* Utility bar */}
      <div className="hidden bg-navy text-white md:block">
        <div className="container-page flex h-9 items-center justify-between text-[0.8rem]">
          <p className="flex items-center gap-2 text-white/75">
            <MapPin aria-hidden className="size-3.5 text-orange" />
            {brand.location}
          </p>
          <LanguageSwitcher lang={lang} label={nav.language} tone="light" />
        </div>
      </div>

      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Link href={routes.home(lang)} className="shrink-0" aria-label="JB Plough – home">
          <Wordmark descriptor={brand.descriptor} />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => {
              const active = isActive(l.href, l.exact);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative inline-flex min-h-11 items-center px-3.5 font-heading text-[1.02rem] font-semibold transition-colors ${
                      active ? "text-navy" : "text-ink/75 hover:text-navy"
                    }`}
                  >
                    {l.label}
                    {active && <span aria-hidden className="absolute inset-x-3.5 -bottom-[1px] h-[3px] bg-orange" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="md:hidden">
            <LanguageSwitcher lang={lang} label={nav.language} />
          </div>
          <div className="hidden sm:block">
            <Link
              href={quoteHref}
              className={buttonClass("primary", "md")}
              onClick={() => track("quote_request", { location: "header" })}
            >
              {nav.getQuote}
            </Link>
          </div>
          <button
            ref={menuButton}
            type="button"
            className="grid size-12 place-items-center rounded-xs text-navy hover:bg-mist lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
            <span className="sr-only">{open ? nav.closeMenu : nav.menu}</span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-[calc(4.5rem+1px)] bottom-0 z-40 overflow-y-auto border-t border-line bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="container-page py-4">
          <ul className="divide-y divide-line">
            {links.map((l) => {
              const active = isActive(l.href, l.exact);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-14 items-center justify-between font-heading text-xl font-semibold ${
                      active ? "text-navy" : "text-ink/80"
                    }`}
                  >
                    {l.label}
                    {active && <span aria-hidden className="h-[3px] w-6 bg-orange" />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href={quoteHref}
            onClick={() => {
              setOpen(false);
              track("quote_request", { location: "mobile_menu" });
            }}
            className={buttonClass("primary", "lg", "mt-6 w-full")}
          >
            {nav.getQuote}
          </Link>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <MapPin aria-hidden className="size-4 text-orange" />
            {brand.location}
          </p>
        </nav>
      </div>
    </header>
  );
}
