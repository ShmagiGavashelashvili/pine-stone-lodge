export const stepperClass =
  "flex h-11 w-11 items-center justify-center rounded-md text-pine transition hover:bg-stone focus-visible:outline-2 focus-visible:outline-pine disabled:opacity-30 disabled:hover:bg-transparent";

/** Field outline colour; pine/70 on white is above the 3:1 non-text contrast minimum. */
export const fieldBorder = "border-pine/70";

export const inputClass =
  `w-full rounded-lg border ${fieldBorder} bg-white px-3 py-3 text-ink outline-none transition focus:border-pine focus:ring-2 focus:ring-pine`;

export const fieldClass =
  "w-full rounded-lg border bg-white px-4 py-3 text-ink outline-none transition focus:border-pine focus:ring-2 focus:ring-pine";
