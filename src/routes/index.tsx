import { createFileRoute } from "@tanstack/react-router";
import { BridalLetter } from "@/components/anniversary/BridalLetter";
import { Finale } from "@/components/anniversary/Finale";
import { Gallery } from "@/components/anniversary/Gallery";
import { Hero } from "@/components/anniversary/Hero";
import { Loader } from "@/components/anniversary/Loader";
import { LoveStory } from "@/components/anniversary/LoveStory";
import { MusicProvider } from "@/components/anniversary/Music";
import { PreWeddingFilm } from "@/components/anniversary/PreWeddingFilm";
import { Varmala } from "@/components/anniversary/Varmala";
import { WeddingHighlights } from "@/components/anniversary/WeddingHighlights";
import { media } from "@/config/media";

const title = "Khushboo ❤️ Shekhar — One Month of Forever";
const description =
  "A first-month wedding anniversary keepsake for Khushboo and Shekhar, made with their wedding films, photographs and a letter from her brother.";

// No og:image here: the photos are local files, so hosting supplies the preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <MusicProvider>
      <Loader />
      <main>
        <Hero />
        <LoveStory />
        <PreWeddingFilm />
        <Varmala />
        {media.weddingFilms.length > 0 && <WeddingHighlights />}
        <Gallery />
        <BridalLetter />
        <Finale />
      </main>
    </MusicProvider>
  );
}
