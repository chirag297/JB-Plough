"use client";

import Image from "next/image";
import { useState } from "react";
import { Expand } from "lucide-react";
import type { Product } from "@/data/products";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Lightbox } from "../gallery/lightbox";

/** Product detail gallery: large photo, thumbnails, fullscreen viewer. */
export function ProductGallery({
  product,
  lang,
  labels,
}: {
  product: Product;
  lang: Locale;
  labels: Dictionary["lightbox"];
}) {
  const [active, setActive] = useState(0);
  const [viewer, setViewer] = useState<number | null>(null);
  const images = product.images;
  const current = images[active];
  const stage = (s: "light" | "dark") => (s === "dark" ? "bg-black" : "bg-mist product-stage-light");

  return (
    <div>
      <button
        type="button"
        onClick={() => setViewer(active)}
        className={`group relative block aspect-[5/4] w-full overflow-hidden ${stage(current.stage)}`}
      >
        <span className="absolute inset-0 p-6 sm:p-10">
          <span className="relative block h-full w-full">
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt[lang]}
              fill
              preload={active === 0}
              fetchPriority={active === 0 ? "high" : undefined}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="animate-fade object-contain"
            />
          </span>
        </span>
        <span className="absolute right-3 bottom-3 grid size-11 place-items-center bg-white text-navy">
          <Expand aria-hidden className="size-5" />
          <span className="sr-only">{labels.open}</span>
        </span>
      </button>

      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-current={i === active ? "true" : undefined}
                aria-label={img.alt[lang]}
                className={`relative block aspect-square w-full overflow-hidden border-2 transition-colors ${stage(img.stage)} ${
                  i === active ? "border-orange" : "border-transparent hover:border-line"
                }`}
              >
                <span className="absolute inset-1.5">
                  <Image src={img.src} alt="" fill sizes="120px" className="object-contain" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <Lightbox
        images={images.map((img) => ({ src: img.src, width: img.width, height: img.height, alt: img.alt[lang], caption: product.name[lang] }))}
        index={viewer}
        onIndexChange={setViewer}
        onClose={() => setViewer(null)}
        labels={labels}
        lang={lang}
      />
    </div>
  );
}
