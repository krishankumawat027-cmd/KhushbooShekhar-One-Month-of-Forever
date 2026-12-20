import { useCallback, useImperativeHandle, useRef, useState, type Ref } from "react";
import { Maximize2, Play } from "lucide-react";
import type { Film } from "@/config/media";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { useMusic } from "./Music";
import { SmartImage } from "./SmartImage";

export type VideoPlayerHandle = { play: () => void };

type Status = "idle" | "playing" | "error";

/**
 * Cinematic film player: a large thumbnail with a custom play button that
 * turns into the real video, with playback controls and full screen.
 * The video file is not downloaded until someone presses play.
 */
export function VideoPlayer({
  film,
  className,
  ref,
}: {
  film: Film;
  className?: string;
  ref?: Ref<VideoPlayerHandle>;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const counted = useRef(false);
  const music = useMusic();
  const [status, setStatus] = useState<Status>("idle");
  const [shownSrc, setShownSrc] = useState(film.src);

  // A different film was chosen: go back to its thumbnail.
  if (shownSrc !== film.src) {
    setShownSrc(film.src);
    setStatus("idle");
  }

  const play = useCallback((reload = false) => {
    const video = videoRef.current;
    if (!video) return;
    document.querySelectorAll("video").forEach((other) => {
      if (other !== video) other.pause();
    });
    if (reload) video.load();
    setStatus("playing");
    video.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("error");
    });
  }, []);

  useImperativeHandle(ref, () => ({ play }), [play]);

  const onStarted = () => {
    if (counted.current) return;
    counted.current = true;
    music.videoStarted();
  };
  const onStopped = () => {
    if (!counted.current) return;
    counted.current = false;
    music.videoStopped();
  };

  const goFullScreen = () => {
    const video = videoRef.current as
      (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!video) return;
    if (typeof video.requestFullscreen === "function") {
      video.requestFullscreen().catch(() => undefined);
    } else {
      video.webkitEnterFullscreen?.();
    }
  };

  return (
    <div
      className={cn(
        "film-frame group relative aspect-video w-full overflow-hidden rounded-lg bg-noir",
        className,
      )}
    >
      <video
        ref={videoRef}
        src={film.src}
        poster={film.poster}
        preload="none"
        playsInline
        controls={status === "playing"}
        aria-label={film.title}
        className="absolute inset-0 h-full w-full bg-noir object-contain"
        onPlay={onStarted}
        onPause={onStopped}
        onEmptied={onStopped}
        onEnded={() => {
          onStopped();
          setStatus("idle");
        }}
        onError={() => {
          onStopped();
          setStatus("error");
        }}
      />

      {status !== "playing" && (
        <div className="absolute inset-0">
          <SmartImage
            src={film.poster}
            alt={`${film.title} thumbnail`}
            className="h-full w-full object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-noir/80 via-noir/20 to-noir/30" />

          {status === "idle" ? (
            <button
              type="button"
              onClick={() => play()}
              aria-label={`Play ${film.title}`}
              className="absolute inset-0 grid place-items-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold"
            >
              <span className="relative grid h-20 w-20 place-items-center rounded-full border border-gold-soft/80 bg-noir/35 text-noir-foreground backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:bg-gold group-hover:text-primary-foreground sm:h-24 sm:w-24">
                <span className="absolute inset-0 animate-ping rounded-full border border-gold-soft/40 [animation-duration:2.6s]" />
                <Play className="ml-1 h-8 w-8 sm:h-9 sm:w-9" fill="currentColor" strokeWidth={0} />
              </span>
            </button>
          ) : (
            <div
              role="status"
              className="fade-in absolute inset-0 grid place-items-center bg-noir/60 px-6 text-center"
            >
              <div>
                <p className="font-script text-4xl text-gold-soft sm:text-5xl">
                  {site.video.errorTitle}
                </p>
                <p className="mt-3 font-sans text-sm tracking-wide text-noir-foreground/80">
                  {site.video.errorMessage}
                </p>
                <button
                  type="button"
                  onClick={() => play(true)}
                  className="mt-5 rounded-full border border-gold/60 px-5 py-2 font-sans text-xs uppercase tracking-[0.25em] text-gold-soft transition-colors hover:bg-gold hover:text-primary-foreground"
                >
                  {site.video.retry}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {status === "playing" && (
        <button
          type="button"
          onClick={goFullScreen}
          aria-label="Full screen"
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-noir/60 text-noir-foreground opacity-80 backdrop-blur-sm transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-gold"
        >
          <Maximize2 className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
