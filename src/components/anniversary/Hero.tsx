import { ChevronDown } from "lucide-react";
import { media } from "@/config/media";
import { site } from "@/config/site";
import { Hearted } from "./Hearted";
import { useMusic } from "./Music";
import { Petals } from "./Petals";
import { Ornament } from "./SectionHeading";
import { SmartImage } from "./SmartImage";

export function Hero() {
  const music = useMusic();

  const relive = () => {
    // The first tap is the visitor's cue: the music may begin now.
    music.start({ quiet: true });
    document.getElementById("love-story")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="welcome"
      className="relative isolate flex min-h-svh items-center justify-center overflow-hidden bg-noir text-noir-foreground"
    >
      <SmartImage
        src={media.hero.src}
        alt={media.hero.alt}
        focus={media.hero.focus}
        priority
        className="kenburns absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div aria-hidden className="hero-veil absolute inset-0 -z-10" />
      <Petals count={24} />

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-28 text-center">
        <p
          className="hero-line text-glow font-display text-xl italic text-noir-foreground/90 sm:text-2xl lg:text-3xl"
          style={{ animationDelay: "2.1s" }}
        >
          {site.hero.opening}
        </p>
        <h1
          className="hero-line text-glow mt-8 font-script text-6xl leading-[1.15] sm:text-8xl lg:text-9xl"
          style={{ animationDelay: "2.8s" }}
        >
          <Hearted text={site.title} heartClassName="text-rose h-[0.42em] w-[0.42em] mx-[0.22em]" />
        </h1>
        <div className="hero-line mt-8" style={{ animationDelay: "3.4s" }}>
          <Ornament />
        </div>
        <p
          className="hero-line text-glow mt-8 font-display text-2xl font-medium uppercase tracking-[0.22em] text-gold-soft sm:text-3xl"
          style={{ animationDelay: "3.8s" }}
        >
          {site.hero.greeting}
        </p>
        <p
          className="hero-line text-glow mt-4 font-sans text-sm font-light uppercase tracking-[0.35em] text-noir-foreground/85 sm:text-base"
          style={{ animationDelay: "4.2s" }}
        >
          {site.dates}
        </p>
        <div className="hero-line mt-12" style={{ animationDelay: "4.7s" }}>
          <button
            type="button"
            onClick={relive}
            className="group relative overflow-hidden rounded-full border border-gold-soft/80 bg-noir/25 px-9 py-4 font-sans text-sm uppercase tracking-[0.3em] text-noir-foreground backdrop-blur-sm transition-all duration-500 hover:border-gold hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <span className="bg-gold-gradient absolute inset-0 -z-10 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
            {site.hero.button}
          </button>
        </div>
      </div>

      <ChevronDown
        aria-hidden
        className="absolute bottom-7 left-1/2 z-10 h-6 w-6 -translate-x-1/2 animate-bounce text-gold-soft/80"
      />
    </section>
  );
}
