import { AUTOFOCUS_ATTRIBUTE, FOCUS_DELAY_MS } from "@/constants/sections";
import type { SectionId } from "@/constants/sections";

/**
 * The sections module: how to link and navigate to the page's sections.
 * Ids live in constants/sections.ts; links use `sectionHref`; scripted navigation
 * goes through `goToSection`.
 */

export function sectionHref(id: SectionId): string {
  return `#${id}`;
}

export function goToSection(
  id: SectionId,
  options: { block?: ScrollLogicalPosition; focus?: boolean } = {},
): void {
  const section = document.getElementById(id);
  if (!section) return;
  section.scrollIntoView({ behavior: "smooth", block: options.block ?? "start" });
  if (options.focus) {
    window.setTimeout(() => {
      section.querySelector<HTMLElement>(`[${AUTOFOCUS_ATTRIBUTE}]`)?.focus({ preventScroll: true });
    }, FOCUS_DELAY_MS);
  }
}
