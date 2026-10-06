import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { BookingProvider } from "@/context/BookingContext";
import { useBooking } from "./useBooking";

const stay = { checkIn: "2030-01-01", checkOut: "2030-01-03", guests: 2 };
const wrapper = ({ children }: { children: ReactNode }) => <BookingProvider>{children}</BookingProvider>;

describe("useBooking", () => {
  it("starts with no booking", () => {
    const { result } = renderHook(() => useBooking(), { wrapper });
    expect(result.current.booking).toBeNull();
  });

  it("stores and clears a booking", () => {
    const { result } = renderHook(() => useBooking(), { wrapper });
    act(() => result.current.setBooking(stay));
    expect(result.current.booking).toEqual(stay);
    act(() => result.current.setBooking(null));
    expect(result.current.booking).toBeNull();
  });

  it("shares state between consumers", () => {
    const { result } = renderHook(() => ({ a: useBooking(), b: useBooking() }), { wrapper });
    act(() => result.current.a.setBooking(stay));
    expect(result.current.b.booking).toEqual(stay);
  });

  it("throws outside the provider", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => renderHook(() => useBooking())).toThrow("useBooking must be used inside BookingProvider");
    spy.mockRestore();
  });
});
