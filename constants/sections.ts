/** Section ids of the landing page. Sections set `id={SECTION.x}`; see lib/sections.ts for navigation. */
export const SECTION = {
  top: "top",
  about: "about",
  booking: "booking",
  rooms: "rooms",
  amenities: "amenities",
  gallery: "gallery",
  reviews: "reviews",
  contact: "contact",
} as const;

export type SectionId = (typeof SECTION)[keyof typeof SECTION];

/** Marks the element inside a section that `goToSection(..., { focus: true })` focuses. */
export const AUTOFOCUS_ATTRIBUTE = "data-autofocus";

// Smooth scrolling has no completion event; focus after it has had time to settle.
export const FOCUS_DELAY_MS = 600;
