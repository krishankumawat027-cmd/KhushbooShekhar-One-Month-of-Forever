import { useMemo, useState } from "react";
import { Expand } from "lucide-react";
import { media, type GalleryCategory } from "@/config/media";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Lightbox";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SmartImage } from "./SmartImage";

type Filter = "All" | GalleryCategory;

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);

  const filters = useMemo<Filter[]>(
    () => ["All", ...new Set(media.gallery.map((photo) => photo.category))],
    [],
  );
  const photos = useMemo(
    () => media.gallery.filter((photo) => filter === "All" || photo.category === filter),
    [filter],
  );

  return (
    <section id="gallery" className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading eyebrow="Wedding Gallery" title={site.gallery.title} />

      <Reveal className="mx-auto mb-12 flex max-w-4xl flex-wrap justify-center gap-2.5">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => {
              setFilter(name);
              setOpen(null);
            }}
            className={cn(
              "rounded-full border px-4 py-2 font-sans text-xs uppercase tracking-[0.2em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
              filter === name
                ? "bg-gold-gradient border-transparent text-primary-foreground shadow-[var(--shadow-soft)]"
                : "border-border bg-card text-muted-foreground hover:border-gold hover:text-foreground",
            )}
          >
            {name}
          </button>
        ))}
      </Reveal>

      <div className="mx-auto max-w-7xl columns-2 gap-3 sm:gap-5 md:columns-3 xl:columns-4">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`View photo: ${photo.alt}`}
            className="fade-in group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-md bg-secondary shadow-[var(--shadow-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:mb-5"
          >
            <SmartImage
              src={photo.src}
              alt={photo.alt}
              className="h-auto w-full transition-transform duration-[1600ms] ease-out group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-end justify-between gap-3 bg-linear-to-t from-noir/75 via-transparent to-transparent p-4 text-left opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="font-display text-base italic text-noir-foreground">
                {photo.alt}
              </span>
              <Expand className="h-4 w-4 shrink-0 text-gold-soft" aria-hidden />
            </span>
          </button>
        ))}
      </div>

      <Lightbox photos={photos} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </section>
  );
}
