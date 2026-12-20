import { cn } from "@/lib/utils";
import { Hearted, HeartMark } from "./Hearted";
import { Reveal } from "./Reveal";

export function Ornament({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex items-center justify-center gap-4", className)}>
      <span className="h-px w-16 bg-linear-to-r from-transparent to-gold sm:w-24" />
      <HeartMark className="heartbeat mx-0 h-3 w-3 text-rose" />
      <span className="h-px w-16 bg-linear-to-l from-transparent to-gold sm:w-24" />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  tone?: "light" | "dark";
}) {
  return (
    <Reveal className="mx-auto mb-14 max-w-3xl text-center sm:mb-20">
      <p
        className={cn(
          "font-sans text-xs font-normal uppercase tracking-[0.4em]",
          tone === "dark" ? "text-gold" : "text-gold-deep",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-5 font-display text-4xl font-medium leading-tight text-balance sm:text-5xl lg:text-6xl",
          tone === "dark" ? "text-noir-foreground" : "text-foreground",
        )}
      >
        <Hearted text={title} />
      </h2>
      <Ornament className="mt-7" />
      {subtitle && (
        <p
          className={cn(
            "mt-7 font-display text-xl italic text-balance sm:text-2xl",
            tone === "dark" ? "text-noir-foreground/75" : "text-muted-foreground",
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
