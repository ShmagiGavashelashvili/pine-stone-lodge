import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { rooms } from "@/data";
import { RoomModal } from "./RoomModal";

const [standard, deluxe] = rooms;

describe("RoomModal", () => {
  it("renders closed and empty without a room", () => {
    const { container } = render(<RoomModal room={null} onClose={() => {}} />);
    expect(container.querySelector("dialog")).not.toHaveAttribute("open");
    expect(screen.queryByRole("heading", { name: standard.name })).not.toBeInTheDocument();
  });

  it("shows the room's details", () => {
    render(<RoomModal room={standard} onClose={() => {}} />);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAccessibleName(standard.name);
    expect(within(dialog).getByText(new RegExp(`Up to ${standard.maxGuests} guests`))).toBeInTheDocument();
    expect(within(dialog).getByText(standard.description)).toBeInTheDocument();
    expect(within(dialog).getByText(`$${standard.pricePerNight}`)).toBeInTheDocument();
    for (const feature of standard.features) expect(within(dialog).getByText(feature)).toBeInTheDocument();
  });

  it("switches the main photo from the thumbnails", async () => {
    render(<RoomModal room={standard} onClose={() => {}} />);
    const dialog = screen.getByRole("dialog");
    const main = () => within(dialog).getAllByRole("img").find((i) => i.getAttribute("alt"))!;
    expect(main()).toHaveAttribute("src", standard.photos[0].src);
    await userEvent.click(screen.getByRole("button", { name: `Show photo 2 of ${standard.photos.length}` }));
    expect(main()).toHaveAttribute("src", standard.photos[1].src);
    expect(screen.getByRole("button", { name: /Show photo 2/ })).toHaveAttribute("aria-current", "true");
  });

  it("resets to the first photo when a different room opens", async () => {
    const { rerender } = render(<RoomModal room={standard} onClose={() => {}} />);
    await userEvent.click(screen.getByRole("button", { name: /Show photo 2/ }));
    rerender(<RoomModal room={deluxe} onClose={() => {}} />);
    expect(screen.getByRole("button", { name: /Show photo 1/ })).toHaveAttribute("aria-current", "true");
  });

  it("closes with the close button", async () => {
    const onClose = vi.fn();
    render(<RoomModal room={standard} onClose={onClose} />);
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  describe("Reserve this room", () => {
    beforeEach(() => {
      vi.useFakeTimers({ shouldAdvanceTime: true });
      document.body.insertAdjacentHTML(
        "beforeend",
        `<form id="booking"><input data-autofocus aria-label="check-in" /></form>`,
      );
    });
    afterEach(() => {
      vi.useRealTimers();
      document.getElementById("booking")?.remove();
    });

    it("closes, scrolls to the booking bar and focuses check-in", async () => {
      const onClose = vi.fn();
      render(<RoomModal room={standard} onClose={onClose} />);
      await userEvent.click(screen.getByRole("button", { name: "Reserve this room" }));
      expect(onClose).toHaveBeenCalled();
      expect(document.getElementById("booking")!.scrollIntoView).toHaveBeenCalledWith({
        behavior: "smooth",
        block: "center",
      });
      await vi.advanceTimersByTimeAsync(600);
      expect(screen.getByLabelText("check-in")).toHaveFocus();
    });
  });
});
