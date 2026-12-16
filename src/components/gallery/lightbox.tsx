"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export type LightboxImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

/**
 * Accessible fullscreen image viewer built on the native <dialog> element:
 * focus is trapped by the browser, Escape closes it, arrow keys and swipe change photos.
 */
export function Lightbox({
  images,
  index,
  onIndexChange,
  onClose,
  labels,
  lang,
}: {
  images: LightboxImage[];
  index: number | null;
  onIndexChange: (i: number) => void;
  onClose: () => void;
  labels: Dictionary["lightbox"];
  lang: Locale;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const open = index !== null;
  const count = images.length;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      onIndexChange((index + delta + count) % count);
    },
    [index, count, onIndexChange],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  const current = index !== null ? images[index] : null;
  const ctrl =
    "grid size-12 place-items-center rounded-xs bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:bg-white/20";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onCancel={onClose}
      onKeyDown={onKeyDown}
      aria-label={current?.alt}
      lang={lang === "gu" ? "gu-IN" : "en-IN"}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-navy-900/97 p-0 text-white backdrop:bg-black/70"
    >
      {current && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="text-sm text-white/70" aria-live="polite">
              {index! + 1} {labels.of} {count}
              {current.caption && <span className="ml-3 text-white">{current.caption}</span>}
            </p>
            <button type="button" className={ctrl} onClick={onClose} autoFocus>
              <X aria-hidden className="size-6" />
              <span className="sr-only">{labels.close}</span>
            </button>
          </div>

          <div
            className="relative flex-1"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              sizes="100vw"
              className="animate-fade object-contain p-2 sm:p-8"
            />
          </div>

          {count > 1 && (
            <div className="flex items-center justify-center gap-3 px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <button type="button" className={ctrl} onClick={() => go(-1)}>
                <ChevronLeft aria-hidden className="size-6" />
                <span className="sr-only">{labels.previous}</span>
              </button>
              <button type="button" className={ctrl} onClick={() => go(1)}>
                <ChevronRight aria-hidden className="size-6" />
                <span className="sr-only">{labels.next}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
