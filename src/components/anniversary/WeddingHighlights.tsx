import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Play } from "lucide-react";
import { media } from "@/config/media";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SmartImage } from "./SmartImage";
import { VideoPlayer, type VideoPlayerHandle } from "./VideoPlayer";

export function WeddingHighlights() {
  const films = media.weddingFilms;
  const [selected, setSelected] = useState(0);
  const player = useRef<VideoPlayerHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const current = films[selected] ?? films[0];

  const choose = (index: number) => {
    // Swap the film first, then start it within the same tap so sound is allowed.
    flushSync(() => setSelected(index));
    player.current?.play();
    stage.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section
      id="wedding-highlights"
      className="relative overflow-hidden bg-noir px-6 py-24 text-noir-foreground sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-rose/10 to-transparent"
      />
      <SectionHeading eyebrow="Wedding Highlights" title={site.wedding.title} tone="dark" />

      <div className="mx-auto max-w-6xl">
        {current ? (
          <>
            <Reveal>
              <div ref={stage}>
                <VideoPlayer ref={player} film={current} />
              </div>
              <div className="mt-9 text-center" aria-live="polite">
                <p className="font-sans text-xs uppercase tracking-[0.35em] text-gold">
                  Now showing
                </p>
                <h3 className="mt-3 font-script text-4xl sm:text-5xl">{current.title}</h3>
                <p className="mt-2 font-display text-xl italic text-noir-foreground/70">
                  {current.description}
                </p>
              </div>
            </Reveal>

            <ul className="mt-16 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {films.map((film, i) => {
                const active = i === selected;
                return (
                  <li key={film.id}>
                    <Reveal delay={(i % 3) * 120}>
                      <button
                        type="button"
                        onClick={() => choose(i)}
                        aria-label={`Play ${film.title} in the main player`}
                        aria-current={active ? "true" : undefined}
                        className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                      >
                        <span
                          className={cn(
                            "relative block aspect-video overflow-hidden rounded-md ring-1 transition-all duration-500",
                            active
                              ? "ring-2 ring-gold"
                              : "ring-noir-foreground/15 group-hover:ring-gold/70",
                          )}
                        >
                          <SmartImage
                            src={film.poster}
                            alt={`${film.title} thumbnail`}
                            className="h-full w-full object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-110"
                          />
                          <span className="absolute inset-0 bg-linear-to-t from-noir/80 via-transparent to-noir/20" />
                          <span className="absolute inset-0 grid place-items-center">
                            <span className="grid h-14 w-14 place-items-center rounded-full border border-gold-soft/80 bg-noir/40 backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:bg-gold group-hover:text-primary-foreground">
                              <Play
                                className="ml-0.5 h-5 w-5"
                                fill="currentColor"
                                strokeWidth={0}
                              />
                            </span>
                          </span>
                          {active && (
                            <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 font-sans text-[10px] uppercase tracking-[0.25em] text-primary-foreground">
                              Now showing
                            </span>
                          )}
                        </span>
                        <span className="mt-4 block font-display text-2xl font-medium">
                          {film.title}
                        </span>
                        <span className="mt-1 block font-display text-lg italic text-noir-foreground/65">
                          {film.description}
                        </span>
                      </button>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </>
        ) : (
          <p
            role="status"
            className="mx-auto max-w-3xl py-10 text-center font-display text-xl italic text-noir-foreground/70"
          >
            {site.wedding.emptyFilm}
          </p>
        )}
      </div>
    </section>
  );
}
