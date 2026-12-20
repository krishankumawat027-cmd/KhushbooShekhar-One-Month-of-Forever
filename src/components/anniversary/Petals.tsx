import type { CSSProperties } from "react";
import { Heart } from "lucide-react";

// Repeatable "random" numbers, so the server and the browser draw the same petals.
function seeded(index: number, salt: number) {
  const x = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return Math.round((x - Math.floor(x)) * 1000) / 1000;
}

export function Petals({ count = 20 }: { count?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
      {Array.from({ length: count }, (_, i) => {
        const size = 10 + Math.round(seeded(i, 1) * 14);
        const duration = 11 + Math.round(seeded(i, 2) * 12);
        const style = {
          left: `${Math.round(seeded(i, 3) * 100)}%`,
          width: `${size}px`,
          height: `${Math.round(size * 1.25)}px`,
          opacity: 0.45 + Math.round(seeded(i, 4) * 45) / 100,
          animationDuration: `${duration}s`,
          animationDelay: `-${Math.round(seeded(i, 5) * duration * 10) / 10}s`,
          "--drift": `${Math.round(seeded(i, 6) * 220 - 110)}px`,
        } as CSSProperties;
        return <span key={i} className="petal" style={style} />;
      })}
    </div>
  );
}

export function FloatingHearts({ count = 14 }: { count?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
      {Array.from({ length: count }, (_, i) => {
        const size = 12 + Math.round(seeded(i, 7) * 20);
        const duration = 9 + Math.round(seeded(i, 8) * 9);
        const style = {
          left: `${Math.round(seeded(i, 9) * 100)}%`,
          animationDuration: `${duration}s`,
          animationDelay: `-${Math.round(seeded(i, 10) * duration * 10) / 10}s`,
          "--drift": `${Math.round(seeded(i, 11) * 120 - 60)}px`,
        } as CSSProperties;
        return (
          <span key={i} className="rise-heart" style={style}>
            <Heart width={size} height={size} fill="currentColor" strokeWidth={0} />
          </span>
        );
      })}
    </div>
  );
}
