import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/config/media";
import { SmartImage } from "./SmartImage";

/** Full-screen photo viewer with Next / Previous, keyboard arrows and swipe. */
export function Lightbox({
  photos,
  index,
  onChange,
  onClose,
}: {
  photos: Photo[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<number | null>(null);
  const open = index !== null;

  const step = useCallback(
    (delta: number) => {
      if (index === null || photos.length === 0) return;
      onChange((index + delta + photos.length) % photos.length);
    },
    [index, photos.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose, step]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const photo = index === null ? undefined : photos[index];
  if (index === null || !photo) return null;

  const arrow =
    "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-gold/40 bg-noir/60 text-noir-foreground backdrop-blur-sm transition-colors hover:bg-gold hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-gold sm:h-14 sm:w-14";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fade-in fixed inset-0 z-50 flex flex-col bg-noir/95 backdrop-blur-md"
      onClick={onClose}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        const end = event.changedTouches[0]?.clientX;
        touchStart.current = null;
        if (start === null || end === undefined) return;
        if (end - start > 50) step(-1);
        if (start - end > 50) step(1);
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 text-noir-foreground">
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold-soft">
          {index + 1} / {photos.length}
        </p>
        <button
          ref={closeRef}
          type="button"
          aria-label="Close photo viewer"
          onClick={onClose}
          className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 transition-colors hover:bg-gold hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-gold"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-20">
        {photos.length > 1 && (
          <button
            type="button"
            aria-label="Previous photo"
            className={`${arrow} left-3 sm:left-6`}
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}
        <div
          key={photo.src}
          className="lightbox-image flex max-h-full max-w-full items-center justify-center"
          onClick={(event) => event.stopPropagation()}
        >
          <SmartImage
            src={photo.src}
            alt={photo.alt}
            priority
            className="max-h-[78svh] max-w-full rounded-md object-contain shadow-2xl"
          />
        </div>
        {photos.length > 1 && (
          <button
            type="button"
            aria-label="Next photo"
            className={`${arrow} right-3 sm:right-6`}
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        )}
      </div>

      <p className="px-6 py-5 text-center font-display text-lg italic text-noir-foreground/85">
        {photo.caption ?? photo.alt}
      </p>
    </div>
  );
}
