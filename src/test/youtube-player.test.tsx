import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { YouTubePlayer } from "@/components/anniversary/YouTubePlayer";
import { media } from "@/config/media";

describe("YouTubePlayer", () => {
  it.each([media.preWeddingFilm, media.varmala.film])(
    "renders a responsive YouTube embed for $title",
    (film) => {
      const { container } = render(<YouTubePlayer film={film} />);
      expect(screen.queryByTitle(film.title)).not.toBeInTheDocument();
      fireEvent.click(screen.getByRole("button", { name: `Play ${film.title}` }));

      const iframe = screen.getByTitle(film.title);
      const expectedUrl = new URL(film.src);
      expectedUrl.searchParams.set("autoplay", "1");
      expectedUrl.searchParams.set("controls", "1");
      expectedUrl.searchParams.set("playsinline", "1");

      expect(film.src).toMatch(/^https:\/\/www\.youtube\.com\/embed\//);
      expect(iframe).toHaveAttribute("src", expectedUrl.toString());
      expect(iframe).toHaveAttribute("allowfullscreen");
      expect(iframe).toHaveAttribute("loading", "eager");
      expect(iframe.getAttribute("allow")).toContain("autoplay");
      expect(iframe.getAttribute("allow")).toContain("encrypted-media");
      expect(container.firstChild).toHaveClass("aspect-video");
    },
  );
});
