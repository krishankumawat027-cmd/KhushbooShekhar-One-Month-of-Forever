import { useState } from "react";
import { media } from "@/config/media";
import { site } from "@/config/site";
import { Lightbox } from "./Lightbox";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SmartImage } from "./SmartImage";
import { YouTubePlayer } from "./YouTubePlayer";

export function Varmala() {
  const [open, setOpen] = useState<number | null>(null);
  const { film, photos } = media.varmala;

  return (
    <section id="varmala" className="relative overflow-hidden bg-blush px-6 py-24 sm:py-32">
      <SectionHeading eyebrow="Varmala Moments" title={site.varmala.title} />

      <div className="mx-auto max-w-6xl">
        <Reveal>
          <YouTubePlayer film={film} />
          <p className="mt-8 text-center font-sans text-xs uppercase tracking-[0.35em] text-gold-deep">
            {film.title}
          </p>
          <p className="mt-2 text-center font-display text-xl italic text-muted-foreground">
            {film.description}
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-16 max-w-3xl text-center sm:mt-20">
          <p className="font-script text-4xl leading-snug text-rose-deep sm:text-5xl">
            {site.varmala.quote}
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-4xl gap-8 sm:grid-cols-2 sm:gap-12">
          {photos.map((photo, i) => (
            <Reveal key={photo.src} delay={i * 150} className={i % 2 === 1 ? "sm:mt-14" : ""}>
              <figure>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`View photo: ${photo.alt}`}
                  className="group block w-full rounded-t-full bg-card p-2.5 shadow-[var(--shadow-soft)] ring-1 ring-gold/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <span className="block overflow-hidden rounded-t-full">
                    <SmartImage
                      src={photo.src}
                      alt={photo.alt}
                      className="aspect-[3/4] w-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
                    />
                  </span>
                </button>
                {photo.caption && (
                  <figcaption className="mt-5 text-center font-display text-xl italic text-muted-foreground">
                    {photo.caption}
                  </figcaption>
                )}
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox photos={photos} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </section>
  );
}
