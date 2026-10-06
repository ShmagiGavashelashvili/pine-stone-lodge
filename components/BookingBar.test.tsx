import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BookingProvider } from "@/context/BookingContext";
import { useBooking } from "@/hooks/useBooking";
import { BookingBar } from "./BookingBar";

function Probe() {
  const { booking } = useBooking();
  return <output data-testid="booking">{booking ? JSON.stringify(booking) : "none"}</output>;
}

function setup(maxGuests = 4) {
  document.body.insertAdjacentHTML("beforeend", `<section id="rooms"></section>`);
  const user = userEvent.setup();
  render(
    <BookingProvider>
      <BookingBar maxGuests={maxGuests} />
      <Probe />
    </BookingProvider>,
  );
  return {
    user,
    checkIn: screen.getByLabelText("Check-in") as HTMLInputElement,
    checkOut: screen.getByLabelText("Check-out") as HTMLInputElement,
    submit: screen.getByRole("button", { name: "Check Availability" }),
    add: screen.getByRole("button", { name: "Add a guest" }),
    remove: screen.getByRole("button", { name: "Remove a guest" }),
  };
}

const fill = (el: HTMLInputElement, value: string) => userEvent.type(el, value);

describe("BookingBar", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"], now: new Date(2030, 0, 10) });
  });
  afterEach(() => {
    vi.useRealTimers();
    document.getElementById("rooms")?.remove();
  });

  it("restricts dates to today onwards and check-out to after check-in", async () => {
    const { checkIn, checkOut } = setup();
    expect(checkIn).toHaveAttribute("min", "2030-01-10");
    expect(checkOut).toHaveAttribute("min", "2030-01-11");
    await fill(checkIn, "2030-02-01");
    expect(checkOut).toHaveAttribute("min", "2030-02-02");
  });

  it("shows an error for every empty date and moves nothing forward", async () => {
    const { user, submit } = setup();
    await user.click(submit);
    expect(screen.getByText("Choose a check-in date.")).toBeInTheDocument();
    expect(screen.getByText("Choose a check-out date.")).toBeInTheDocument();
    expect(screen.getByTestId("booking")).toHaveTextContent("none");
    expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
  });

  it("flags aria-invalid and links the error message", async () => {
    const { user, submit, checkIn } = setup();
    await user.click(submit);
    expect(checkIn).toHaveAttribute("aria-invalid", "true");
    expect(checkIn.getAttribute("aria-describedby")).toBe(screen.getByText("Choose a check-in date.").id);
  });

  it("rejects a check-in in the past", async () => {
    const { user, submit, checkIn, checkOut } = setup();
    await fill(checkIn, "2030-01-02");
    await fill(checkOut, "2030-01-05");
    await user.click(submit);
    expect(screen.getByText("Check-in can't be in the past.")).toBeInTheDocument();
  });

  it("rejects a check-out that is not after check-in", async () => {
    const { user, submit, checkIn, checkOut } = setup();
    await fill(checkIn, "2030-02-05");
    await fill(checkOut, "2030-02-05");
    await user.click(submit);
    expect(screen.getByText("Check-out must be after check-in.")).toBeInTheDocument();
  });

  it("clears a check-out that falls on or before a new check-in", async () => {
    const { checkIn, checkOut } = setup();
    await fill(checkIn, "2030-02-05");
    await fill(checkOut, "2030-02-07");
    expect(checkOut.value).toBe("2030-02-07");
    await userEvent.clear(checkIn);
    await fill(checkIn, "2030-02-09");
    expect(checkOut.value).toBe("");
  });

  it("clears errors as soon as a field is edited", async () => {
    const { user, submit, checkIn } = setup();
    await user.click(submit);
    await fill(checkIn, "2030-02-01");
    expect(screen.queryByText("Choose a check-in date.")).not.toBeInTheDocument();
  });

  it("steps guests between 1 and the maximum, disabling at each end", async () => {
    const { user, add, remove } = setup(3);
    expect(screen.getByText("2 guests")).toBeInTheDocument();
    await user.click(add);
    expect(screen.getByText("3 guests")).toBeInTheDocument();
    expect(add).toBeDisabled();
    await user.click(remove);
    await user.click(remove);
    expect(screen.getByText("1 guest")).toBeInTheDocument();
    expect(remove).toBeDisabled();
  });

  it("publishes a valid stay and scrolls to the rooms", async () => {
    const { user, submit, checkIn, checkOut, add } = setup();
    await fill(checkIn, "2030-02-01");
    await fill(checkOut, "2030-02-04");
    await user.click(add);
    await user.click(submit);
    expect(JSON.parse(screen.getByTestId("booking").textContent!)).toEqual({
      checkIn: "2030-02-01",
      checkOut: "2030-02-04",
      guests: 3,
    });
    expect(document.getElementById("rooms")!.scrollIntoView).toHaveBeenCalled();
  });
});
