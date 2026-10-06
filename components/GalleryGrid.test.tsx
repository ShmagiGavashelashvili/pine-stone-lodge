import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import type { Photo } from "@/types";
import { GalleryGrid } from "./GalleryGrid";

const photos: Photo[] = ["a", "b", "c"].map((n) => ({
  src: `/images/${n}.jpg`,
  alt: `Photo ${n}`,
  width: 800,
  height: 600,
}));

const viewer = () => screen.getByRole("dialog", { name: "Photo viewer" });
const shown = () => viewer().querySelector("img")!;

async function open(n: string) {
  await userEvent.click(screen.getByRole("button", { name: `Open photo: Photo ${n}` }));
}

describe("GalleryGrid", () => {
  it("renders a button per photo and keeps the viewer closed", () => {
    render(<GalleryGrid photos={photos} />);
    expect(screen.getAllByRole("button")).toHaveLength(3);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens the lightbox on the clicked photo", async () => {
    render(<GalleryGrid photos={photos} />);
    await open("b");
    expect(shown()).toHaveAttribute("src", "/images/b.jpg");
  });

  it("steps forward and back with the buttons, wrapping at both ends", async () => {
    render(<GalleryGrid photos={photos} />);
    await open("c");
    await userEvent.click(screen.getByRole("button", { name: "Next photo" }));
    expect(shown()).toHaveAttribute("src", "/images/a.jpg");
    await userEvent.click(screen.getByRole("button", { name: "Previous photo" }));
    expect(shown()).toHaveAttribute("src", "/images/c.jpg");
  });

  it("steps with the arrow keys", async () => {
    render(<GalleryGrid photos={photos} />);
    await open("a");
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(shown()).toHaveAttribute("src", "/images/b.jpg");
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(shown()).toHaveAttribute("src", "/images/c.jpg");
  });

  it("ignores unrelated keys", async () => {
    render(<GalleryGrid photos={photos} />);
    await open("a");
    fireEvent.keyDown(window, { key: "x" });
    expect(shown()).toHaveAttribute("src", "/images/a.jpg");
  });

  it("closes with the close button", async () => {
    render(<GalleryGrid photos={photos} />);
    await open("a");
    await userEvent.click(screen.getByRole("button", { name: "Close viewer" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes on a backdrop click", async () => {
    render(<GalleryGrid photos={photos} />);
    await open("a");
    fireEvent.click(viewer());
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("stops listening for arrow keys once closed", async () => {
    render(<GalleryGrid photos={photos} />);
    await open("a");
    await userEvent.click(screen.getByRole("button", { name: "Close viewer" }));
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens on the same photo again after closing", async () => {
    render(<GalleryGrid photos={photos} />);
    await open("b");
    await userEvent.click(screen.getByRole("button", { name: "Close viewer" }));
    await open("b");
    expect(shown()).toHaveAttribute("src", "/images/b.jpg");
  });
});
