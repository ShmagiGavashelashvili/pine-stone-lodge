# Glossary

**Stay**: the validated trio of check-in date, check-out date and guest count that a visitor searches with. A Stay is meant to be produced by `validate` in `lib/stay.ts`, which guarantees that check-out is always after check-in, check-in is never in the past, and guests are within the largest room's capacity. (The `Stay` type itself is structural, so this is a convention, not enforced by the compiler.)

**Quote**: what a Stay costs for one Room: nights, total price and whether the guests fit (the `Quote` type and `quote` function in `lib/stay.ts`).

**Room**: one of the bookable room types (Standard, Deluxe, Suite) in `data.ts`.
