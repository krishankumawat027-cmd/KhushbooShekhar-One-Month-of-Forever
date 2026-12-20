import { useRef, useState } from "react";
import { Maximize2, Play } from "lucide-react";
import type { Film } from "@/config/media";
import { cn } from "@/lib/utils";
import { SmartImage } from "./SmartImage";

export function YouTubePlayer({ film, className }: { film: Film; className?: string }) {
  const [started, setStarted] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const embedUrl = new URL(film.src);
  embedUrl.searchParams.set("autoplay", started ? "1" : "0");
  embedUrl.searchParams.set("controls", "1");
  embedUrl.searchParams.set("playsinline", "1");

  const goFullScreen = () => {
    iframeRef.current?.requestFullscreen().catch(() => undefined);
  };

  return (
    <div
      className={cn(
        "film-frame group relative aspect-video w-full overflow-hidden rounded-lg bg-noir",
        className,
      )}
    >
      {started ? (
        <>
          <iframe
            ref={iframeRef}
            src={embedUrl.toString()}
            title={film.title}
            loading="eager"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full border-0"
          />
          <button
            type="button"
            onClick={goFullScreen}
            aria-label="Full screen"
            className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-noir/60 text-noir-foreground opacity-80 backdrop-blur-sm transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-gold"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        </>
      ) : (
        <div className="absolute inset-0">
          <SmartImage
            src={film.poster}
            alt={`${film.title} thumbnail`}
            className="h-full w-full object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-noir/80 via-noir/20 to-noir/30" />
          <button
            type="button"
            onClick={() => setStarted(true)}
            aria-label={`Play ${film.title}`}
            className="absolute inset-0 grid place-items-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold"
          >
            <span className="relative grid h-20 w-20 place-items-center rounded-full border border-gold-soft/80 bg-noir/35 text-noir-foreground backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:bg-gold group-hover:text-primary-foreground sm:h-24 sm:w-24">
              <span className="absolute inset-0 animate-ping rounded-full border border-gold-soft/40 [animation-duration:2.6s]" />
              <Play className="ml-1 h-8 w-8 sm:h-9 sm:w-9" fill="currentColor" strokeWidth={0} />
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
