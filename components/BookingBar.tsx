"use client";

import { Minus, Plus } from "lucide-react";
import { useId, useState } from "react";
import type { FormEvent } from "react";
import { MIN_GUESTS, minCheckOut, nextCheckOut, today, validate } from "@/lib/stay";
import type { StayErrors } from "@/lib/stay";
import { useBooking } from "./BookingProvider";

const stepperClass =
  "flex h-9 w-9 items-center justify-center rounded-md text-pine transition hover:bg-stone focus-visible:outline-2 focus-visible:outline-pine disabled:opacity-30 disabled:hover:bg-transparent";

const inputClass =
  "w-full rounded-lg border border-stone bg-white px-3 py-3 text-ink outline-none transition focus:border-pine focus:ring-2 focus:ring-pine/30";

export function BookingBar({ maxGuests }: { maxGuests: number }) {
  const id = useId();
  const { setBooking } = useBooking();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [errors, setErrors] = useState<StayErrors>({});

  const todayISO = today();

  function onCheckInChange(value: string) {
    setCheckIn(value);
    setCheckOut((current) => nextCheckOut(value, current));
    setErrors({});
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = validate({ checkIn, checkOut, guests }, { today: todayISO, maxGuests });
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setBooking(result.stay);
    document.getElementById("rooms")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <form
      id="booking"
      onSubmit={onSubmit}
      noValidate
      aria-label="Check availability"
      className="w-full rounded-2xl bg-background/95 p-4 shadow-2xl backdrop-blur md:p-5"
    >
      <div className="grid gap-4 md:grid-cols-[1fr_1fr_0.7fr_auto] md:items-end">
        <div>
          <label htmlFor={`${id}-in`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-pine">
            Check-in
          </label>
          <input
            id={`${id}-in`}
            name="checkIn"
            type="date"
            min={todayISO}
            value={checkIn}
            onChange={(e) => onCheckInChange(e.target.value)}
            aria-invalid={Boolean(errors.checkIn)}
            aria-describedby={errors.checkIn ? `${id}-in-err` : undefined}
            className={inputClass}
          />
          {errors.checkIn && (
            <p id={`${id}-in-err`} role="alert" className="mt-1 text-sm text-red-700">
              {errors.checkIn}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${id}-out`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-pine">
            Check-out
          </label>
          <input
            id={`${id}-out`}
            name="checkOut"
            type="date"
            min={minCheckOut(checkIn, todayISO)}
            value={checkOut}
            onChange={(e) => {
              setCheckOut(e.target.value);
              setErrors({});
            }}
            aria-invalid={Boolean(errors.checkOut)}
            aria-describedby={errors.checkOut ? `${id}-out-err` : undefined}
            className={inputClass}
          />
          {errors.checkOut && (
            <p id={`${id}-out-err`} role="alert" className="mt-1 text-sm text-red-700">
              {errors.checkOut}
            </p>
          )}
        </div>

        <div>
          <span id={`${id}-guests-label`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-pine">
            Guests
          </span>
          <div
            role="group"
            aria-labelledby={`${id}-guests-label`}
            className="flex items-center justify-between rounded-lg border border-stone bg-white px-1.5 py-1.5"
          >
            <button
              type="button"
              aria-label="Remove a guest"
              disabled={guests <= MIN_GUESTS}
              onClick={() => setGuests((g) => Math.max(MIN_GUESTS, g - 1))}
              className={stepperClass}
            >
              <Minus size={18} aria-hidden />
            </button>
            <span aria-live="polite" className="select-none px-2 text-ink">
              {guests} {guests === 1 ? "guest" : "guests"}
            </span>
            <button
              type="button"
              aria-label="Add a guest"
              disabled={guests >= maxGuests}
              onClick={() => setGuests((g) => Math.min(maxGuests, g + 1))}
              className={stepperClass}
            >
              <Plus size={18} aria-hidden />
            </button>
          </div>
          {errors.guests && (
            <p role="alert" className="mt-1 text-sm text-red-700">
              {errors.guests}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="rounded-lg bg-pine px-6 py-3 font-semibold text-white transition hover:bg-pine-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
        >
          Check Availability
        </button>
      </div>
    </form>
  );
}
