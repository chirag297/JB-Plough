import Image from "next/image";
import type { ProductImage } from "@/data/products";
import type { Locale } from "@/i18n/config";

/**
 * Presents a product photo on a neutral "stage". Light-background photos sit on the
 * mist colour with multiply blending (leftover white turns into the stage colour);
 * dark-background photos sit on black. The photo itself is never cropped.
 */
export function ProductStage({
  image,
  lang,
  sizes,
  priority,
  className = "",
  padding = "p-6 sm:p-10",
  children,
}: {
  image: ProductImage;
  lang: Locale;
  sizes: string;
  priority?: boolean;
  className?: string;
  padding?: string;
  children?: React.ReactNode;
}) {
  const stage = image.stage === "dark" ? "bg-black" : "bg-mist product-stage-light";
  return (
    <div className={`relative overflow-hidden ${stage} ${className}`}>
      <div className={`relative h-full w-full ${padding}`}>
        <div className="relative h-full w-full">
          <Image
            src={image.src}
            alt={image.alt[lang]}
            fill
            sizes={sizes}
            preload={priority}
            fetchPriority={priority ? "high" : undefined}
            className="object-contain"
          />
        </div>
      </div>
      {children}
    </div>
  );
}
