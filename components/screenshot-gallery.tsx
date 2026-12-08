"use client";

import * as React from "react";
import Image from "next/image";
import { Lightbox } from "@/components/lightbox";

export interface GalleryImage {
  src: string;
  alt: string;
}

/**
 * Screenshot gallery: thumbnails in a grid; clicking one opens the
 * full-size image in the shared lightbox (prev/next, counter, zoom,
 * keyboard ← → Esc, swipe on touch screens).
 */
export function ScreenshotGallery({ images }: { images: GalleryImage[] }) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  return (
    <div className="mt-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="group overflow-hidden rounded-xl border border-zinc-200 text-left shadow-sm transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-800"
            aria-label={`Open full-size screenshot: ${img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={1280}
              height={1400}
              className="h-auto w-full transition-transform group-hover:scale-[1.02]"
            />
            <span className="block px-3 py-2 text-xs text-zinc-600 dark:text-zinc-400">
              {img.alt} — click to enlarge
            </span>
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          images={images}
          index={openIndex}
          title="Screenshot"
          onClose={() => setOpenIndex(null)}
        />
      )}
    </div>
  );
}
