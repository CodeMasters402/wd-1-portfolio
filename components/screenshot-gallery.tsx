"use client";

import * as React from "react";
import Image from "next/image";
import { X } from "lucide-react";

export interface GalleryImage {
  src: string;
  alt: string;
}

/**
 * Screenshot gallery: thumbnails in a grid; clicking one opens the
 * full-size image in a lightbox (Escape or the × button closes it).
 */
export function ScreenshotGallery({ images }: { images: GalleryImage[] }) {
  const [open, setOpen] = React.useState<GalleryImage | null>(null);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open ]);

  return (
    <div className="mt-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {images.map((img) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setOpen(img)}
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

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-size screenshot: ${open.alt}`}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            onClick={() => setOpen(null)}
            aria-label="Close full-size screenshot"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-900 hover:bg-zinc-200"
          >
            <X className="size-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={open.src}
            alt={open.alt}
            className="max-h-[90vh] max-w-full rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
