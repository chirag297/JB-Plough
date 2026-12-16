import { MapPin, Navigation } from "lucide-react";
import { business } from "@/config/business";
import type { Dictionary } from "@/i18n/get-dictionary";
import { TrackedLink } from "../contact-actions";
import { buttonClass } from "../ui/button";
import { MapEmbed } from "./map-embed";

export function LocationCard({ dict, location }: { dict: Dictionary; location: string }) {
  return (
    <div className="border border-line bg-white">
      <MapEmbed title={dict.contact.mapTitle} loadLabel={dict.contact.mapLoad} note={dict.contact.mapNote} />
      <div className="p-6 sm:p-8">
        <h3 className="text-xl font-semibold">{dict.contact.locationTitle}</h3>
        <address className="mt-3 flex gap-3 text-[1.02rem] leading-relaxed text-ink not-italic">
          <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-orange" />
          <span>
            <span className="block font-semibold text-navy">{business.brandName}</span>
            {dict.brand.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </span>
        </address>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <TrackedLink
            href={business.mapsUrl}
            external
            event="directions_click"
            params={{ location }}
            className={buttonClass("primary", "md")}
          >
            <Navigation aria-hidden className="size-5" />
            {dict.actions.getDirections}
          </TrackedLink>
        </div>
      </div>
    </div>
  );
}
