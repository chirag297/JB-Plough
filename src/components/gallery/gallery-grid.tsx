"use client";

import Image from "next/image";
import { useState } from "react";
import { Expand } from "lucide-react";
import type { GalleryImage } from "@/data/products";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Lightbox } from "./lightbox";
import { reveal } from "@/lib/reveal";

/**
 * Consistent product photo grid. High-resolution photos get the large tiles;
 * lower-resolution photos are shown in smaller tiles after them.
 */
export function GalleryGrid({
  images,
  lang,
  labels,
  limit,
}: {
  images: GalleryImage[];
  lang: Locale;
  labels: Dictionary["lightbox"];
  limit?: number;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const shown = limit ? images.slice(0, limit) : images;
  const lbImages = images.map((img) => ({
    src: img.src,
    width: img.width,
    height: img.height,
    alt: img.alt[lang],
    caption: img.productName[lang],
  }));

  return (
    <>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {shown.map((img, i) => {
          const span = img.lowRes ? "lg:col-span-2" : i === 0 ? "lg:col-span-4 lg:row-span-2" : "lg:col-span-2";
          const stage = img.stage === "dark" ? "bg-black" : "bg-mist product-stage-light";
          const tall = i === 0 && !img.lowRes ? "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[30rem]" : "aspect-[4/3]";
          return (
            <li key={img.src} className={span} {...reveal("zoom", (i % 3) * 120)}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className={`group relative block w-full overflow-hidden ${stage} ${tall}`}
              >
                <span className="absolute inset-0 p-5 sm:p-7">
                  <span className="relative block h-full w-full">
                    <Image
                      src={img.src}
                      alt={img.alt[lang]}
                      fill
                      sizes={i === 0 ? "(min-width: 1024px) 66vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                      className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </span>
                </span>
                <span
                  className={`absolute right-3 bottom-3 grid size-10 place-items-center bg-white text-navy opacity-90 transition-opacity group-hover:opacity-100`}
                >
                  <Expand aria-hidden className="size-4" />
                  <span className="sr-only">{labels.open}</span>
                </span>
                <span className="absolute bottom-3 left-3 bg-white/95 px-2.5 py-1 text-left text-[0.8rem] font-semibold text-navy">
                  {img.productName[lang]}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <Lightbox images={lbImages} index={index} onIndexChange={setIndex} onClose={() => setIndex(null)} labels={labels} lang={lang} />
    </>
  );
}
