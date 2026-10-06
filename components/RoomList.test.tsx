import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useEffect } from "react";
import { describe, expect, it } from "vitest";
import { BookingProvider } from "@/context/BookingContext";
import { useBooking } from "@/hooks/useBooking";
import { rooms } from "@/data";
import type { Stay } from "@/types";
import { RoomList } from "./RoomList";

function Seed({ stay }: { stay: Stay }) {
  const { setBooking } = useBooking();
  useEffect(() => setBooking(stay), [setBooking, stay]);
  return null;
}

function setup(stay?: Stay) {
  render(
    <BookingProvider>
      {stay && <Seed stay={stay} />}
      <RoomList rooms={rooms} />
    </BookingProvider>,
  );
  const card = (name: string) => screen.getByRole("heading", { name }).closest("article")!;
  return { card };
}

describe("RoomList", () => {
  it("lists every room with its price and capacity", () => {
    const { card } = setup();
    for (const room of rooms) {
      const c = within(card(room.name));
      expect(c.getByText(`$${room.pricePerNight}`)).toBeInTheDocument();
      expect(c.getByText(new RegExp(`Up to ${room.maxGuests} guests`))).toBeInTheDocument();
      expect(c.getByRole("img")).toHaveAttribute("src", room.photos[0].src);
    }
  });

  it("shows no stay summary or totals before a search", () => {
    setup();
    expect(screen.queryByText(/Your stay:/)).not.toBeInTheDocument();
    expect(screen.queryByText(/for \d+ nights?/)).not.toBeInTheDocument();
  });

  it("summarises the stay and totals each room that fits", () => {
    const { card } = setup({ checkIn: "2030-03-01", checkOut: "2030-03-04", guests: 2 });
    expect(screen.getByRole("status")).toHaveTextContent("Your stay: 1 Mar – 4 Mar · 3 nights · 2 guests");
    expect(within(card("Standard")).getByText("$540 for 3 nights")).toBeInTheDocument();
  });

  it("uses the singular for a one-night stay", () => {
    const { card } = setup({ checkIn: "2030-03-01", checkOut: "2030-03-02", guests: 1 });
    expect(within(card("Standard")).getByText("$180 for 1 night")).toBeInTheDocument();
  });

  it("dims rooms that cannot sleep the party and explains why", () => {
    const { card } = setup({ checkIn: "2030-03-01", checkOut: "2030-03-03", guests: 3 });
    const standard = card("Standard");
    expect(standard).toHaveClass("bg-stone/60");
    expect(within(standard).getByText("Sleeps up to 2 guests")).toBeInTheDocument();
    expect(within(standard).queryByText(/for 2 nights/)).not.toBeInTheDocument();
    expect(standard).not.toHaveClass("bg-background");
    expect(card("Deluxe")).not.toHaveClass("bg-stone/60");
    expect(card("Deluxe")).toHaveClass("bg-background");
  });

  it("opens the details modal for the chosen room", async () => {
    const { card } = setup();
    expect(screen.getByRole("dialog", { hidden: true })).not.toHaveAttribute("open");
    await userEvent.click(within(card("Deluxe")).getByRole("button", { name: "View Details" }));
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAccessibleName("Deluxe");
  });

  it("closes the modal again", async () => {
    const { card } = setup();
    await userEvent.click(within(card("Deluxe")).getByRole("button", { name: "View Details" }));
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
