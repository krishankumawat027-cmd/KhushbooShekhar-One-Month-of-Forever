import { media } from "@/config/media";
import { site } from "@/config/site";
import { AnniversarySurprise } from "./AnniversarySurprise";
import { Hearted } from "./Hearted";
import { FloatingHearts, Petals } from "./Petals";
import { Reveal } from "./Reveal";
import { Ornament } from "./SectionHeading";
import { SmartImage } from "./SmartImage";

export function Finale() {
  return (
    <section
      id="forever"
      className="relative isolate flex min-h-svh items-center justify-center overflow-hidden bg-noir text-noir-foreground"
    >
      <SmartImage
        src={media.finale.src}
        alt={media.finale.alt}
        focus={media.finale.focus}
        className="kenburns absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div aria-hidden className="hero-veil absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-b from-transparent to-noir"
      />
      <Petals count={16} />
      <FloatingHearts count={14} />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-32 text-center">
        <Reveal>
          <p className="text-glow font-display text-3xl italic sm:text-4xl lg:text-5xl">
            {site.finale.lineOne}
          </p>
        </Reveal>
        <Reveal delay={700}>
          <p className="text-glow mt-4 font-display text-4xl font-medium text-gold-soft sm:text-5xl lg:text-6xl">
            <Hearted text={site.finale.lineTwo} />
          </p>
        </Reveal>
        <Reveal delay={1400}>
          <Ornament className="mt-12" />
          <p className="text-glow mt-10 font-script text-6xl leading-[1.15] sm:text-8xl">
            <Hearted
              text={site.title}
              heartClassName="text-rose h-[0.42em] w-[0.42em] mx-[0.22em]"
            />
          </p>
          <p className="text-glow mt-8 font-display text-2xl font-medium uppercase tracking-[0.22em] text-gold-soft sm:text-3xl">
            {site.finale.greeting}
          </p>
        </Reveal>
        <Reveal delay={2200}>
          <p className="text-glow mx-auto mt-12 max-w-xl font-display text-xl italic text-noir-foreground/85 sm:text-2xl">
            {site.subtitle}
          </p>
          <p className="mt-14 font-sans text-xs uppercase tracking-[0.4em] text-noir-foreground/60">
            {site.tagline} · Made with love by your brother
          </p>
        </Reveal>
        <Reveal delay={2600}>
          <AnniversarySurprise />
        </Reveal>
      </div>
    </section>
  );
}
