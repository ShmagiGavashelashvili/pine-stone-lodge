import { describe, expect, it } from "vitest";
import type { Room } from "@/types";
import { describeStay, maxGuests, minCheckOut, nextCheckOut, quote, validate } from "./stay";

const TODAY = "2026-10-06";
const LIMITS = { today: TODAY, maxGuests: 4 };

const room = (overrides: Partial<Room>): Room => ({
  id: "r",
  name: "R",
  tagline: "",
  description: "",
  sizeSqm: 20,
  maxGuests: 2,
  pricePerNight: 100,
  bed: "",
  photos: [],
  features: [],
  ...overrides,
});

describe("validate", () => {
  it("accepts a normal stay and returns it", () => {
    const result = validate({ checkIn: "2026-10-10", checkOut: "2026-10-13", guests: 2 }, LIMITS);
    expect(result).toEqual({ ok: true, stay: { checkIn: "2026-10-10", checkOut: "2026-10-13", guests: 2 } });
  });

  it("accepts check-in today", () => {
    expect(validate({ checkIn: TODAY, checkOut: "2026-10-07", guests: 1 }, LIMITS).ok).toBe(true);
  });

  it("asks for both dates when empty", () => {
    const result = validate({ checkIn: "", checkOut: "", guests: 2 }, LIMITS);
    expect(result).toEqual({
      ok: false,
      errors: { checkIn: "Choose a check-in date.", checkOut: "Choose a check-out date." },
    });
  });

  it("rejects a check-in in the past", () => {
    const result = validate({ checkIn: "2026-10-05", checkOut: "2026-10-09", guests: 2 }, LIMITS);
    expect(result).toMatchObject({ ok: false, errors: { checkIn: "Check-in can't be in the past." } });
  });

  it("rejects check-out before check-in", () => {
    const result = validate({ checkIn: "2026-10-10", checkOut: "2026-10-09", guests: 2 }, LIMITS);
    expect(result).toMatchObject({ ok: false, errors: { checkOut: "Check-out must be after check-in." } });
  });

  it("rejects check-out on the same day as check-in", () => {
    const result = validate({ checkIn: "2026-10-10", checkOut: "2026-10-10", guests: 2 }, LIMITS);
    expect(result).toMatchObject({ ok: false, errors: { checkOut: "Check-out must be after check-in." } });
  });

  it("rejects a guest count outside the bounds", () => {
    expect(validate({ checkIn: "2026-10-10", checkOut: "2026-10-12", guests: 0 }, LIMITS)).toMatchObject({
      ok: false,
      errors: { guests: "Choose between 1 and 4 guests." },
    });
    expect(validate({ checkIn: "2026-10-10", checkOut: "2026-10-12", guests: 5 }, LIMITS)).toMatchObject({
      ok: false,
      errors: { guests: "Choose between 1 and 4 guests." },
    });
  });
});

describe("check-out bounds", () => {
  it("min check-out is the day after check-in", () => {
    expect(minCheckOut("2026-10-10", TODAY)).toBe("2026-10-11");
  });

  it("min check-out falls back to tomorrow when no check-in is chosen", () => {
    expect(minCheckOut("", TODAY)).toBe("2026-10-07");
  });

  it("min check-out rolls over month and year ends", () => {
    expect(minCheckOut("2026-12-31", TODAY)).toBe("2027-01-01");
    expect(minCheckOut("2026-02-28", TODAY)).toBe("2026-03-01");
  });

  it("clears a check-out that is no longer after the new check-in", () => {
    expect(nextCheckOut("2026-10-12", "2026-10-10")).toBe("");
    expect(nextCheckOut("2026-10-12", "2026-10-12")).toBe("");
  });

  it("keeps a check-out that is still valid", () => {
    expect(nextCheckOut("2026-10-10", "2026-10-12")).toBe("2026-10-12");
    expect(nextCheckOut("", "2026-10-12")).toBe("2026-10-12");
  });
});

describe("quote", () => {
  const stay = { checkIn: "2026-10-10", checkOut: "2026-10-13", guests: 2 };

  it("prices nights times the nightly rate", () => {
    expect(quote(stay, room({ pricePerNight: 180 }))).toEqual({ nights: 3, total: 540, fits: true });
  });

  it("counts a single night", () => {
    expect(quote({ ...stay, checkOut: "2026-10-11" }, room({ pricePerNight: 260 }))).toMatchObject({
      nights: 1,
      total: 260,
    });
  });

  it("flags a room that is too small for the guests", () => {
    expect(quote({ ...stay, guests: 3 }, room({ maxGuests: 2 })).fits).toBe(false);
  });

  it("fits when guests equal capacity", () => {
    expect(quote({ ...stay, guests: 2 }, room({ maxGuests: 2 })).fits).toBe(true);
  });

  it("counts nights across a month boundary", () => {
    expect(quote({ ...stay, checkIn: "2026-10-30", checkOut: "2026-11-02" }, room({})).nights).toBe(3);
  });
});

describe("describeStay", () => {
  it("summarises dates, nights and guests", () => {
    expect(describeStay({ checkIn: "2026-10-16", checkOut: "2026-10-19", guests: 2 })).toBe(
      "16 Oct – 19 Oct · 3 nights · 2 guests",
    );
  });

  it("uses singular nouns", () => {
    expect(describeStay({ checkIn: "2026-10-16", checkOut: "2026-10-17", guests: 1 })).toBe(
      "16 Oct – 17 Oct · 1 night · 1 guest",
    );
  });
});

describe("maxGuests", () => {
  it("is the largest room capacity", () => {
    expect(maxGuests([room({ maxGuests: 2 }), room({ maxGuests: 4 }), room({ maxGuests: 3 })])).toBe(4);
  });
});
