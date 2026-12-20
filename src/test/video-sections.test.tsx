import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { VideoPlayer } from "@/components/anniversary/VideoPlayer";
import { WeddingHighlights } from "@/components/anniversary/WeddingHighlights";
import { MusicProvider } from "@/components/anniversary/Music";
import { media } from "@/config/media";
import { site } from "@/config/site";

describe("video sections", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("reports a playback failure instead of claiming the film is coming soon", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockRejectedValue(
      new DOMException("Unsupported media", "NotSupportedError"),
    );

    render(
      <MusicProvider>
        <VideoPlayer film={media.preWeddingFilm} />
      </MusicProvider>,
    );

    const video = screen.getByLabelText(media.preWeddingFilm.title);
    expect(video).toHaveAttribute("controls");
    expect(video).toHaveAttribute("playsinline");
    expect(video).toHaveAttribute("preload", "metadata");
    expect(video).toHaveAttribute("poster", media.preWeddingFilm.poster);

    fireEvent.click(screen.getByRole("button", { name: `Play ${media.preWeddingFilm.title}` }));

    expect(await screen.findByText(site.video.errorTitle)).toBeVisible();
    expect(screen.getByText(site.video.errorMessage)).toBeVisible();
    expect(screen.queryByText(/coming soon/i)).not.toBeInTheDocument();
  });

  it("keeps Wedding Highlights visible when no film has been uploaded", () => {
    render(<WeddingHighlights />);

    expect(screen.getByRole("heading", { name: site.wedding.title })).toBeVisible();
    expect(screen.getByRole("status")).toHaveTextContent(site.wedding.emptyFilm);
  });
});
