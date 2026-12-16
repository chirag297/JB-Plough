"use client";

import { useState } from "react";
import { MapPinned } from "lucide-react";
import { mapEmbedUrl } from "@/config/business";

/** Google Map that loads only when requested, to keep the page light on slow mobile networks. */
export function MapEmbed({ title, loadLabel, note }: { title: string; loadLabel: string; note: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-mist sm:aspect-[16/10]">
      {show ? (
        <iframe
          title={title}
          src={mapEmbedUrl}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div
          className="absolute inset-0 grid place-items-center"
          style={{
            backgroundImage:
              "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        >
          <div className="flex flex-col items-center gap-3 bg-mist px-6 py-5 text-center">
            <MapPinned aria-hidden className="size-9 text-orange" />
            <button
              type="button"
              onClick={() => setShow(true)}
              className="inline-flex min-h-12 items-center rounded-xs border-2 border-navy px-5 font-heading font-semibold text-navy hover:bg-navy hover:text-white"
            >
              {loadLabel}
            </button>
            <p className="text-sm text-muted">{note}</p>
          </div>
        </div>
      )}
    </div>
  );
}
