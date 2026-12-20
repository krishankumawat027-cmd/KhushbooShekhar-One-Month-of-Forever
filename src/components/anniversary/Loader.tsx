import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { HeartMark } from "./Hearted";

/** The opening curtain shown for a moment while the page gets ready. */
export function Loader() {
  const [phase, setPhase] = useState<"showing" | "leaving" | "gone">("showing");

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const leave = window.setTimeout(() => {
      setPhase("leaving");
      document.body.style.overflow = previous;
    }, 2000);
    const remove = window.setTimeout(() => setPhase("gone"), 3000);
    return () => {
      window.clearTimeout(leave);
      window.clearTimeout(remove);
      document.body.style.overflow = previous;
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      role="status"
      aria-label="Loading"
      className={cn(
        "fixed inset-0 z-[60] grid place-items-center bg-background transition-opacity duration-1000",
        phase === "leaving" && "pointer-events-none opacity-0",
      )}
    >
      <div className="px-6 text-center">
        <p className="font-script text-6xl text-foreground sm:text-7xl">
          {site.bride.charAt(0)}
          <HeartMark className="mx-3 h-7 w-7 text-rose-deep" />
          {site.groom.charAt(0)}
        </p>
        <div className="mx-auto mt-8 h-px w-48 overflow-hidden bg-border">
          <div className="loader-bar bg-gold-gradient h-full w-full" />
        </div>
        <p className="mt-6 font-sans text-xs uppercase tracking-[0.45em] text-gold-deep">
          {site.tagline}
        </p>
      </div>
    </div>
  );
}
