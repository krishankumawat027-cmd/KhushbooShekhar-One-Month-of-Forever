import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AnniversarySurprise } from "@/components/anniversary/AnniversarySurprise";
import { site } from "@/config/site";

describe("AnniversarySurprise", () => {
  it("celebrates the cake with a message and confetti", () => {
    render(<AnniversarySurprise />);

    const cakeButton = screen.getByRole("button", {
      name: "Celebrate the anniversary with cake",
    });
    fireEvent.click(cakeButton);

    expect(cakeButton).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(site.celebration.cake.message)).toBeVisible();
    expect(document.querySelector(".surprise-confetti")).toBeInTheDocument();
  });

  it("opens the gift and reveals the anniversary message", () => {
    render(<AnniversarySurprise />);

    fireEvent.click(screen.getByRole("button", { name: site.celebration.gift.button }));

    expect(screen.getByRole("button", { name: "Surprise opened" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByText(site.celebration.gift.greeting)).toBeVisible();
    expect(screen.getByText(site.celebration.gift.lineOne)).toBeVisible();
    expect(screen.getByText(site.celebration.gift.lineTwo)).toBeVisible();
    expect(document.querySelector(".gift-scene[data-open='true']")).toBeInTheDocument();
  });
});
