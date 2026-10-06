import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Reveal } from "./Reveal";

vi.mock("motion/react", async (importOriginal) => ({
  ...(await importOriginal<typeof import("motion/react")>()),
  useReducedMotion: () => true,
}));

describe("Reveal with reduced motion", () => {
  it("renders fully visible instead of animating in", () => {
    render(
      <Reveal>
        <p>hi</p>
      </Reveal>,
    );
    expect(screen.getByText("hi").parentElement).not.toHaveStyle({ opacity: "0" });
  });
});
