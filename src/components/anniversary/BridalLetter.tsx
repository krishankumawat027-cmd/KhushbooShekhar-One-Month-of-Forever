import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { Hearted, HeartMark } from "./Hearted";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Stage = "closed" | "opening" | "open";

export function BridalLetter() {
  const [stage, setStage] = useState<Stage>("closed");
  const timer = useRef<number | undefined>(undefined);
  const letter = site.letter;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const openEnvelope = () => {
    if (stage !== "closed") return;
    setStage("opening");
    timer.current = window.setTimeout(() => setStage("open"), 1700);
  };

  return (
    <section id="letter" className="relative overflow-hidden bg-secondary px-6 py-24 sm:py-32">
      <SectionHeading eyebrow="The Bridal Letter" title={letter.title} />

      <div className="mx-auto flex min-h-[26rem] max-w-3xl flex-col items-center justify-center">
        {stage !== "open" ? (
          <Reveal className="flex flex-col items-center pt-16">
            <button
              type="button"
              onClick={openEnvelope}
              data-state={stage}
              aria-label="Open the letter"
              className="envelope relative block aspect-[3/2] w-[min(84vw,26rem)] rounded-md focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-gold"
            >
              {/* back */}
              <span className="absolute inset-0 rounded-md bg-gold-deep/70 shadow-[var(--shadow-soft)]" />
              {/* the letter peeking out */}
              <span className="envelope-paper paper absolute inset-x-[6%] bottom-[6%] top-[8%] z-[2] rounded-sm px-5 pt-5 text-left">
                <span className="block font-script text-2xl text-rose-deep">{letter.greeting}</span>
                <span className="mt-3 block h-px w-4/5 bg-border" />
                <span className="mt-3 block h-px w-3/5 bg-border" />
                <span className="mt-3 block h-px w-2/3 bg-border" />
              </span>
              {/* front pocket */}
              <span className="envelope-front absolute inset-0 z-[3] rounded-md bg-linear-to-b from-gold-soft to-beige ring-1 ring-gold/50" />
              {/* flap */}
              <span className="envelope-flap absolute inset-x-0 top-0 h-[56%] rounded-t-md bg-linear-to-b from-gold to-gold-soft" />
              {/* seal */}
              <span className="envelope-seal absolute left-1/2 top-[54%] z-[5] grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-rose-deep shadow-lg ring-2 ring-rose-soft/60">
                <HeartMark className="mx-0 h-5 w-5 text-blush" />
              </span>
            </button>
            <p className="mt-10 font-sans text-xs uppercase tracking-[0.35em] text-gold-deep">
              {letter.hint}
            </p>
          </Reveal>
        ) : (
          <article className="letter-in paper relative w-full rounded-md px-7 py-12 ring-1 ring-gold/40 sm:px-14 sm:py-16">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-3 rounded-sm border border-gold/35"
            />
            <p
              className="letter-line font-script text-4xl text-rose-deep sm:text-5xl"
              style={{ animationDelay: "0.3s" }}
            >
              {letter.greeting}
            </p>
            <div className="mt-8 space-y-6 font-display text-xl leading-relaxed text-foreground sm:text-2xl sm:leading-relaxed">
              {letter.paragraphs.map((paragraph, i) => (
                <p
                  key={paragraph}
                  className="letter-line"
                  style={{ animationDelay: `${0.7 + i * 0.35}s` }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div
              className="letter-line mt-10 text-right"
              style={{ animationDelay: `${0.9 + letter.paragraphs.length * 0.35}s` }}
            >
              <p className="font-display text-xl italic text-muted-foreground sm:text-2xl">
                {letter.closing}
              </p>
              <p className="mt-2 font-script text-4xl text-rose-deep sm:text-5xl">
                <Hearted text={letter.signature} heartClassName="text-rose-deep" />
              </p>
            </div>
            <div className="relative mt-10 text-center">
              <button
                type="button"
                onClick={() => setStage("closed")}
                className="rounded-full border border-gold/60 px-6 py-2.5 font-sans text-xs uppercase tracking-[0.3em] text-gold-deep transition-colors hover:bg-gold hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Fold the letter
              </button>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
