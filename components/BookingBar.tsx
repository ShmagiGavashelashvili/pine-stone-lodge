"use client";

import { Minus, Plus } from "lucide-react";
import { useId, useState } from "react";
import type { SyntheticEvent } from "react";
import { fieldBorder, inputClass, stepperClass } from "@/constants/styles";
import { SECTION } from "@/constants/sections";
import { MIN_GUESTS } from "@/constants/stay";
import { pluralize } from "@/lib/format";
import { goToSection } from "@/lib/sections";
import { minCheckOut, nextCheckOut, today, validate } from "@/lib/stay";
import type { StayErrors } from "@/lib/stay";
import { useBooking } from "@/hooks/useBooking";
import { FieldError } from "./FieldError";

// From md the error floats under its field, so showing it never moves the row (the bar reserves room for two lines below).
// iOS Safari sizes date inputs from the native widget (overflowing the card) and renders them blank when empty.
const dateInputClass =
  "block h-12 min-w-0 max-w-full appearance-none text-left [&::-webkit-date-and-time-value]:min-h-[1.5em] [&::-webkit-date-and-time-value]:text-left";

function DatePlaceholder({ show }: { show: boolean }) {
  return show ? (
    <span aria-hidden className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-ink/50 md:hidden">
      Select date
    </span>
  ) : null;
}

const errorClass = "text-red-700 md:absolute md:left-0 md:top-full md:w-max md:max-w-56";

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

  function onSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = validate({ checkIn, checkOut, guests }, { today: todayISO, maxGuests });
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setBooking(result.stay);
    goToSection(SECTION.rooms);
  }

  return (
    <form
      id={SECTION.booking}
      onSubmit={onSubmit}
      noValidate
      aria-label="Check availability"
      className="w-full rounded-2xl bg-background/95 [&_:focus-visible]:outline-pine p-4 shadow-2xl backdrop-blur md:p-5 md:pb-12"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto_auto] md:items-end">
        <div className="md:relative">
          <label htmlFor={`${id}-in`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-pine">
            Check-in
          </label>
          <div className="relative">
            <input
              id={`${id}-in`}
              name="checkIn"
              data-autofocus
              type="date"
              min={todayISO}
              value={checkIn}
              onChange={(e) => onCheckInChange(e.target.value)}
              aria-invalid={Boolean(errors.checkIn)}
              aria-describedby={errors.checkIn ? `${id}-in-err` : undefined}
              className={`${inputClass} ${dateInputClass}`}
            />
            <DatePlaceholder show={!checkIn} />
          </div>
          {errors.checkIn && (
            <FieldError id={`${id}-in-err`} className={errorClass}>{errors.checkIn}</FieldError>
          )}
        </div>

        <div className="md:relative">
          <label htmlFor={`${id}-out`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-pine">
            Check-out
          </label>
          <div className="relative">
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
              className={`${inputClass} ${dateInputClass}`}
            />
            <DatePlaceholder show={!checkOut} />
          </div>
          {errors.checkOut && (
            <FieldError id={`${id}-out-err`} className={errorClass}>{errors.checkOut}</FieldError>
          )}
        </div>

        <div className="md:relative">
          <span id={`${id}-guests-label`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-pine">
            Guests
          </span>
          <div
            role="group"
            aria-labelledby={`${id}-guests-label`}
            className={`flex items-center justify-between rounded-lg border ${fieldBorder} bg-white px-1.5 py-0.5`}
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
            <span aria-live="polite" className="min-w-[5.5rem] select-none whitespace-nowrap px-2 text-center text-ink">
              {pluralize(guests, "guest")}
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
            <FieldError className={errorClass}>{errors.guests}</FieldError>
          )}
        </div>

        <button
          type="submit"
          className="whitespace-nowrap rounded-lg bg-pine px-6 py-3 font-semibold text-white transition hover:bg-pine-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
        >
          Check Availability
        </button>
      </div>
    </form>
  );
}
