import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Music2, VolumeX } from "lucide-react";
import { media } from "@/config/media";
import { cn } from "@/lib/utils";

type MusicContextValue = {
  playing: boolean;
  /** Starts the music. Must be called from a click or tap. */
  start: (options?: { quiet?: boolean }) => void;
  stop: () => void;
  toggle: () => void;
  /** Films call these so the music steps aside while a film plays. */
  videoStarted: () => void;
  videoStopped: () => void;
};

const MusicContext = createContext<MusicContextValue | null>(null);

export function useMusic() {
  const value = useContext(MusicContext);
  if (!value) throw new Error("useMusic must be used inside <MusicProvider>");
  return value;
}

export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const wanted = useRef(false);
  const activeVideos = useRef(0);
  const resumeTimer = useRef<number | undefined>(undefined);
  const noticeTimer = useRef<number | undefined>(undefined);
  const [playing, setPlaying] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = useCallback((text: string) => {
    setNotice(text);
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(null), 3500);
  }, []);

  const start = useCallback(
    (options?: { quiet?: boolean }) => {
      const audio = audioRef.current;
      if (!audio || !media.music) return;
      wanted.current = true;
      audio.volume = media.music.volume;
      audio.play().catch(() => {
        wanted.current = false;
        setPlaying(false);
        if (!options?.quiet) showNotice("The music will be added soon");
      });
    },
    [showNotice],
  );

  const stop = useCallback(() => {
    wanted.current = false;
    window.clearTimeout(resumeTimer.current);
    audioRef.current?.pause();
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused) stop();
    else start();
  }, [start, stop]);

  const videoStarted = useCallback(() => {
    window.clearTimeout(resumeTimer.current);
    activeVideos.current += 1;
    audioRef.current?.pause();
  }, []);

  const videoStopped = useCallback(() => {
    activeVideos.current = Math.max(0, activeVideos.current - 1);
    if (activeVideos.current > 0 || !wanted.current) return;
    window.clearTimeout(resumeTimer.current);
    // A short pause, so switching from one film to another does not blip the music.
    resumeTimer.current = window.setTimeout(() => {
      if (activeVideos.current === 0 && wanted.current) {
        audioRef.current?.play().catch(() => undefined);
      }
    }, 400);
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(resumeTimer.current);
      window.clearTimeout(noticeTimer.current);
    },
    [],
  );

  const value = useMemo(
    () => ({ playing, start, stop, toggle, videoStarted, videoStopped }),
    [playing, start, stop, toggle, videoStarted, videoStopped],
  );

  return (
    <MusicContext.Provider value={value}>
      {children}
      {media.music && (
        <>
          {/* No autoplay: the track is only fetched and played after a click or tap. */}
          <audio
            ref={audioRef}
            src={media.music.src}
            preload="none"
            loop
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3 sm:bottom-7 sm:right-7">
            {notice && (
              <p
                role="status"
                className="fade-in rounded-full bg-noir/90 px-4 py-2 font-sans text-xs tracking-wide text-noir-foreground shadow-lg"
              >
                {notice}
              </p>
            )}
            <button
              type="button"
              onClick={toggle}
              aria-pressed={playing}
              aria-label={playing ? "Turn music off" : "Turn music on"}
              className={cn(
                "grid h-12 w-12 place-items-center rounded-full border border-gold/60 shadow-lg backdrop-blur-md transition-all duration-500 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                playing ? "bg-gold-gradient text-primary-foreground" : "bg-noir/75 text-gold-soft",
              )}
            >
              {playing ? (
                <span className="equalizer flex h-4 items-end gap-[3px]" aria-hidden>
                  <span className="h-full w-[3px] rounded-full bg-current" />
                  <span
                    className="h-full w-[3px] rounded-full bg-current"
                    style={{ animationDelay: "0.25s" }}
                  />
                  <span
                    className="h-full w-[3px] rounded-full bg-current"
                    style={{ animationDelay: "0.5s" }}
                  />
                </span>
              ) : (
                <span className="relative grid place-items-center" aria-hidden>
                  <Music2 className="h-5 w-5" />
                  <VolumeX className="absolute -right-2.5 -top-2 h-3 w-3" />
                </span>
              )}
            </button>
          </div>
        </>
      )}
    </MusicContext.Provider>
  );
}
