import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// next/image needs the Next runtime; a plain <img> is enough for unit tests.
vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    // Drop next/image-only props so they don't reach the DOM.
    const { src, alt, fill, priority, ...rest } = props;
    void fill;
    void priority;
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={String(src)} alt={String(alt ?? "")} {...(rest as object)} />;
  },
}));

// jsdom has no <dialog> modal support; model the parts the app relies on.
HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
  this.setAttribute("open", "");
};
HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
  if (!this.open) return;
  this.removeAttribute("open");
  this.dispatchEvent(new Event("close"));
};

// Not implemented by jsdom; used by motion (whileInView) and the section/carousel helpers.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal("IntersectionObserver", IntersectionObserverStub);
Element.prototype.scrollIntoView = vi.fn();

afterEach(() => {
  cleanup();
  document.body.style.overflow = "";
  vi.clearAllMocks();
});
