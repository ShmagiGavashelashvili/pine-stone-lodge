import { useContext } from "react";
import { BookingContext } from "@/context/BookingContext";
import type { BookingContextValue } from "@/context/BookingContext";

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}
