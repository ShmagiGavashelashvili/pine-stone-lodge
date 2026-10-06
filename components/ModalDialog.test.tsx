import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ModalDialog } from "./ModalDialog";

function setup(open: boolean, onClose = vi.fn()) {
  const view = render(
    <ModalDialog open={open} onClose={onClose} label="Demo">
      <button>Inside</button>
    </ModalDialog>,
  );
  const dialog = () => view.container.querySelector("dialog")!;
  const rerender = (next: boolean) =>
    view.rerender(
      <ModalDialog open={next} onClose={onClose} label="Demo">
        <button>Inside</button>
      </ModalDialog>,
    );
  return { dialog, rerender, onClose };
}

describe("ModalDialog", () => {
  it("stays closed while open is false", () => {
    const { dialog } = setup(false);
    expect(dialog()).not.toHaveAttribute("open");
    expect(document.body.style.overflow).toBe("");
  });

  it("opens modally, labels itself and locks page scroll", () => {
    const { dialog } = setup(true);
    expect(dialog()).toHaveAttribute("open");
    expect(dialog()).toHaveAttribute("aria-label", "Demo");
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("closes and unlocks scroll when open becomes false", () => {
    const { dialog, rerender } = setup(true);
    rerender(false);
    expect(dialog()).not.toHaveAttribute("open");
    expect(document.body.style.overflow).toBe("");
  });

  it("opens when open becomes true", () => {
    const { dialog, rerender } = setup(false);
    rerender(true);
    expect(dialog()).toHaveAttribute("open");
  });

  it("calls onClose on a backdrop click", () => {
    const { dialog, onClose } = setup(true);
    fireEvent.click(dialog());
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("ignores clicks on its content", () => {
    const { onClose } = setup(true);
    fireEvent.click(screen.getByText("Inside"));
    expect(onClose).not.toHaveBeenCalled();
  });

  it("calls onClose when the browser closes it (Escape)", () => {
    const { dialog, onClose } = setup(true);
    fireEvent(dialog(), new Event("close"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("unlocks scroll on unmount", () => {
    const view = render(
      <ModalDialog open onClose={() => {}} label="x">
        x
      </ModalDialog>,
    );
    view.unmount();
    expect(document.body.style.overflow).toBe("");
  });
});
