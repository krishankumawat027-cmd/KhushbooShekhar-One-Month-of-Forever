import { useState, type CSSProperties } from "react";
import { Heart } from "lucide-react";
import { site } from "@/config/site";

const confettiCount = 28;

function Confetti({ burst }: { burst: number }) {
  if (!burst) return null;

  return (
    <span key={burst} aria-hidden className="surprise-confetti">
      {Array.from({ length: confettiCount }, (_, index) => (
        <span
          key={index}
          className={`confetti-piece confetti-piece-${index % 5}`}
          style={
            {
              "--burst-angle": `${(index / confettiCount) * 360}deg`,
              "--burst-distance": `${76 + ((index * 37) % 72)}px`,
              "--burst-delay": `${(index % 7) * 18}ms`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  );
}

export function AnniversarySurprise() {
  const [cakeCelebrations, setCakeCelebrations] = useState(0);
  const [giftOpened, setGiftOpened] = useState(false);

  return (
    <div className="anniversary-surprise mx-auto mt-20 max-w-5xl">
      <div className="mb-9 text-center">
        <p className="font-sans text-xs uppercase tracking-[0.4em] text-gold">A little surprise</p>
        <h3 className="mt-3 font-display text-3xl font-medium text-noir-foreground sm:text-4xl">
          {site.celebration.title}
        </h3>
      </div>

      <div className="grid gap-5 md:grid-cols-2 md:gap-7">
        <article className="surprise-card relative overflow-hidden rounded-2xl p-6 text-center sm:p-8">
          <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold-soft">
            A wish for two
          </p>
          <button
            type="button"
            aria-label="Celebrate the anniversary with cake"
            aria-pressed={cakeCelebrations > 0}
            onClick={() => setCakeCelebrations((count) => count + 1)}
            className="cake-button mx-auto mt-4 block w-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <span className="cake-topper">{site.celebration.cake.topper}</span>
            <span className="cake-scene" aria-hidden="true">
              <span className="cake-candle candle-one">
                <span />
              </span>
              <span className="cake-candle candle-two">
                <span />
              </span>
              <span className="cake-candle candle-three">
                <span />
              </span>
              <span className="cake-tier cake-tier-top">
                <span className="cake-frosting" />
              </span>
              <span className="cake-tier cake-tier-bottom">
                <span className="cake-frosting" />
              </span>
              <span className="cake-plate" />
            </span>
            <span className="mt-2 block font-sans text-xs uppercase tracking-[0.2em] text-gold-soft">
              {site.celebration.cake.button}
            </span>
          </button>
          {cakeCelebrations > 0 && (
            <p role="status" className="surprise-message mt-5 font-display text-lg italic">
              <Heart className="mr-2 inline h-4 w-4 fill-current text-rose" aria-hidden="true" />
              {site.celebration.cake.message}
            </p>
          )}
          <Confetti burst={cakeCelebrations} />
          {cakeCelebrations > 0 && (
            <span key={cakeCelebrations} aria-hidden className="cake-heart-burst">
              {[0, 1, 2, 3].map((index) => (
                <Heart
                  key={index}
                  className="cake-burst-heart"
                  style={
                    {
                      "--heart-offset": `${(index - 1.5) * 42}px`,
                      "--heart-delay": `${index * 70}ms`,
                    } as CSSProperties
                  }
                />
              ))}
            </span>
          )}
        </article>

        <article className="surprise-card relative overflow-hidden rounded-2xl p-6 text-center sm:p-8">
          <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold-soft">
            Wrapped with love
          </p>
          <button
            type="button"
            aria-expanded={giftOpened}
            onClick={() => setGiftOpened(true)}
            className="gift-button mx-auto mt-4 block w-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <span className="gift-scene" data-open={giftOpened} aria-hidden="true">
              <span className="gift-bow gift-bow-left" />
              <span className="gift-bow gift-bow-right" />
              <span className="gift-lid">
                <span className="gift-ribbon" />
              </span>
              <span className="gift-box">
                <span className="gift-ribbon" />
              </span>
            </span>
            <span className="mt-5 block font-sans text-sm font-medium uppercase tracking-[0.18em] text-gold-soft">
              {giftOpened ? "Surprise opened" : site.celebration.gift.button}
            </span>
          </button>
          {giftOpened && (
            <div role="status" className="surprise-message mt-5 space-y-2 font-display text-lg">
              <p className="font-script text-3xl text-gold-soft">
                {site.celebration.gift.greeting}
              </p>
              <p>{site.celebration.gift.lineOne}</p>
              <p className="italic text-gold-soft">{site.celebration.gift.lineTwo}</p>
            </div>
          )}
          <Confetti burst={giftOpened ? 1 : 0} />
          {giftOpened && (
            <span aria-hidden className="gift-heart">
              <Heart className="h-5 w-5 fill-current" />
            </span>
          )}
        </article>
      </div>
    </div>
  );
}
