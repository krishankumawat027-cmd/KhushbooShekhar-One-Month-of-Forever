import { Fragment } from "react";
import { cn } from "@/lib/utils";

export function HeartMark({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="love"
      viewBox="0 0 24 24"
      className={cn(
        "heartbeat mx-[0.18em] inline-block h-[0.5em] w-[0.5em] fill-current align-middle text-rose",
        className,
      )}
    >
      <path d="M12 21s-8.500-5.200-8.500-11.300C3.500 6.500 5.900 4.500 8.400 4.500c1.500 0 2.800.800 3.600 2 .800-1.200 2.100-2 3.600-2 2.500 0 4.900 2 4.900 5.200C20.500 15.800 12 21 12 21z" />
    </svg>
  );
}

/** Renders a line of text, drawing every "❤️" as an animated heart. */
export function Hearted({ text, heartClassName }: { text: string; heartClassName?: string }) {
  const parts = text.split("❤️");
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && <HeartMark {...(heartClassName ? { className: heartClassName } : {})} />}
          {part.trim()}
        </Fragment>
      ))}
    </>
  );
}
