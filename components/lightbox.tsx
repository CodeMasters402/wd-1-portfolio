"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import type { GalleryImage } from "@/lib/galleries";
import { cn } from "@/lib/utils";

export interface LightboxProps {
  images: GalleryImage[];
  /** Index to open at. */
  index: number;
  /** Project title, used in the dialog label. */
  title: string;
  onClose: () => void;
}

/**
 * Full-screen lightbox: full-resolution image, prev/next, counter,
 * click-to-zoom, keyboard (← → Esc) and swipe on touch screens.
 * Backdrop click closes; image click toggles zoom.
 */
export function Lightbox({ images, index, title, onClose }: LightboxProps) {
  const [current, setCurrent] = React.useState(index);
  const [zoomed, setZoomed] = React.useState(false);
  const touchX = React.useRef<number | null>(null);

  const total = images.length;
  const image = images[current];

  const go = React.useCallback(
    (dir: 1 | -1) => {
      setZoomed(false);
      setCurrent((c) => (c + dir + total) % total);
    },
    [total]
  );

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  // Lock body scroll while open.
  React.useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — screenshot ${current + 1} of ${total}: ${image.alt}`}
      className="fixed inset-0 z-[70] flex flex-col bg-black/95 text-white"
      onClick={onClose}
    >
      {/* Top bar: counter + zoom + close */}
      <div className="flex shrink-0 items-center justify-between gap-2 px-3 py-2 sm:px-4">
        <span className="rounded-md bg-white/10 px-2.5 py-1 text-sm font-medium tabular-nums">
          {current + 1} / {total}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setZoomed((z) => !z);
            }}
            aria-label={zoomed ? "Zoom out" : "Zoom in to full resolution"}
            title={zoomed ? "Zoom out" : "Zoom in to full resolution"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {zoomed ? <ZoomOut className="size-5" /> : <ZoomIn className="size-5" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="size-5" />
          </button>
        </div>
      </div>

      {/* Image area */}
      <div
        className={cn(
          "min-h-0 flex-1 overflow-auto",
          zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
        )}
        onClick={(e) => {
          e.stopPropagation();
          setZoomed((z) => !z);
        }}
      >
        <div
          className={
            zoomed
              ? "mx-auto w-max p-2"
              : "flex h-full items-center justify-center p-2 sm:p-4"
          }
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            className={
              zoomed
                ? "block max-w-none rounded"
                : "max-h-full max-w-full rounded object-contain"
            }
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchX.current === null || zoomed) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          />
        </div>
      </div>

      {/* Bottom bar: caption + prev/next */}
      <div className="flex shrink-0 items-center justify-between gap-2 px-3 py-3 sm:px-4">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            go(-1);
          }}
          aria-label="Previous screenshot"
          className="inline-flex h-11 items-center gap-1 rounded-full bg-white/10 px-3 text-sm font-medium hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-4"
        >
          <ChevronLeft className="size-5" />
          <span className="hidden sm:inline">Prev</span>
        </button>
        <p className="min-w-0 flex-1 truncate text-center text-sm text-white/80">
          {image.alt}
        </p>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            go(1);
          }}
          aria-label="Next screenshot"
          className="inline-flex h-11 items-center gap-1 rounded-full bg-white/10 px-3 text-sm font-medium hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-4"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
