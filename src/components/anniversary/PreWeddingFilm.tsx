import { media } from "@/config/media";
import { site } from "@/config/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { YouTubePlayer } from "./YouTubePlayer";

export function PreWeddingFilm() {
  return (
    <section
      id="pre-wedding-film"
      className="relative overflow-hidden bg-noir px-6 py-24 text-noir-foreground sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-gold/10 to-transparent"
      />
      <SectionHeading
        eyebrow="The Pre-Wedding Film"
        title={site.preWedding.title}
        subtitle={site.preWedding.subtitle}
        tone="dark"
      />
      <Reveal className="mx-auto max-w-6xl">
        <YouTubePlayer film={media.preWeddingFilm} />
      </Reveal>
    </section>
  );
}
