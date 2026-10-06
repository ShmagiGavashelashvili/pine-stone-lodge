"use client";

import { createContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Stay } from "@/types";

export interface BookingContextValue {
  booking: Stay | null;
  setBooking: (stay: Stay | null) => void;
}

export const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [booking, setBooking] = useState<Stay | null>(null);
  const value = useMemo(() => ({ booking, setBooking }), [booking]);
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}
