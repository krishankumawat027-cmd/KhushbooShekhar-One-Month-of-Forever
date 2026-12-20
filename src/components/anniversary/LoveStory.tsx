import { media } from "@/config/media";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { HeartMark } from "./Hearted";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SmartImage } from "./SmartImage";

export function LoveStory() {
  return (
    <section id="love-story" className="relative overflow-hidden px-6 py-24 sm:py-32">
      <SectionHeading eyebrow="Our Love Story" title={site.loveStory.title} />

      <ol className="relative mx-auto max-w-5xl">
        <span
          aria-hidden
          className="absolute bottom-0 left-4 top-0 w-px bg-linear-to-b from-transparent via-gold to-transparent md:left-1/2"
        />
        {media.loveStory.map((chapter, i) => {
          const flipped = i % 2 === 1;
          return (
            <li key={chapter.title} className="relative pb-16 pl-12 last:pb-0 md:pb-24 md:pl-0">
              <span
                aria-hidden
                className="absolute left-4 top-6 z-10 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full border border-gold bg-background shadow-sm md:left-1/2 md:top-1/2 md:-translate-y-1/2"
              >
                <HeartMark className="mx-0 h-3.5 w-3.5 text-rose-deep" />
              </span>

              <div className="grid items-center gap-8 md:grid-cols-2 md:gap-24">
                <Reveal className={cn(flipped && "md:order-2")}>
                  <div className="rounded-lg bg-card p-2.5 shadow-[var(--shadow-soft)] ring-1 ring-border">
                    <div className="overflow-hidden rounded-md">
                      <SmartImage
                        src={chapter.photo.src}
                        alt={chapter.photo.alt}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-[2000ms] ease-out hover:scale-105"
                      />
                    </div>
                  </div>
                </Reveal>

                <Reveal
                  delay={150}
                  className={cn(flipped ? "md:order-1 md:text-right" : "md:text-left")}
                >
                  <p className="font-sans text-xs uppercase tracking-[0.35em] text-gold-deep">
                    {chapter.label}
                  </p>
                  <h3 className="mt-3 font-script text-4xl text-foreground sm:text-5xl">
                    {chapter.title}
                  </h3>
                  <p className="mt-4 font-display text-xl leading-relaxed text-muted-foreground">
                    {chapter.caption}
                  </p>
                </Reveal>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
