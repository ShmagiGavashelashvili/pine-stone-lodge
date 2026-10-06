import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AUTOFOCUS_ATTRIBUTE, SECTION } from "@/constants/sections";
import { goToSection, sectionHref } from "./sections";

describe("sectionHref", () => {
  it("builds a hash link for every section", () => {
    for (const id of Object.values(SECTION)) expect(sectionHref(id)).toBe(`#${id}`);
  });
});

describe("goToSection", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    document.body.innerHTML = `<section id="booking"><input ${AUTOFOCUS_ATTRIBUTE} /></section>`;
  });
  afterEach(() => vi.useRealTimers());

  it("scrolls the section to the top by default", () => {
    goToSection(SECTION.booking);
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth", block: "start" });
  });

  it("honours the block option", () => {
    goToSection(SECTION.booking, { block: "center" });
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth", block: "center" });
  });

  it("does nothing when the section does not exist", () => {
    goToSection(SECTION.gallery);
    expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
  });

  it("does not focus unless asked", () => {
    goToSection(SECTION.booking);
    vi.advanceTimersByTime(1000);
    expect(document.activeElement).toBe(document.body);
  });

  it("focuses the autofocus element after the scroll has settled", () => {
    goToSection(SECTION.booking, { focus: true });
    expect(document.activeElement).toBe(document.body);
    vi.advanceTimersByTime(600);
    expect(document.activeElement).toBe(document.querySelector("input"));
  });

  it("tolerates a section with no autofocus element", () => {
    document.body.innerHTML = `<section id="booking"></section>`;
    goToSection(SECTION.booking, { focus: true });
    expect(() => vi.advanceTimersByTime(600)).not.toThrow();
  });
});
