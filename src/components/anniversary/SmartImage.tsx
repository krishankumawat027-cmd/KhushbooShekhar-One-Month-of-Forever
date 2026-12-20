import { useEffect, useRef, useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * An image that never looks broken: when the file is missing it shows a soft
 * decorative tile instead. Images load lazily unless `priority` is set.
 */
export function SmartImage({
  src,
  alt,
  className,
  priority = false,
  focus,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  focus?: string | undefined;
}) {
  const ref = useRef<HTMLImageElement>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  useEffect(() => {
    const img = ref.current;
    // Catches an image that failed before the page became interactive.
    if (img && img.complete && img.naturalWidth === 0) setFailedSrc(src);
  }, [src]);

  if (failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn("placeholder-art grid min-h-40 place-items-center", className)}
      >
        <Heart className="h-8 w-8 text-gold-deep/50" strokeWidth={1.25} />
      </div>
    );
  }

  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      style={focus ? { objectPosition: focus } : undefined}
      onError={() => setFailedSrc(src)}
    />
  );
}
