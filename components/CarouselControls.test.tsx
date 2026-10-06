import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { CarouselControls } from "./CarouselControls";

function setup(count = 3) {
  const view = render(
    <>
      <ul id="list">
        {Array.from({ length: count }, (_, i) => (
          <li key={i}>item {i}</li>
        ))}
      </ul>
      <CarouselControls targetId="list" count={count} />
    </>,
  );
  const list = view.container.querySelector<HTMLElement>("#list")!;
  list.style.columnGap = "0px";
  // jsdom has no layout: give each slide a width so scroll maths is meaningful.
  for (const li of Array.from(list.children)) Object.defineProperty(li, "offsetWidth", { value: 100 });
  // jsdom's scrollLeft is read-only in effect, so back it with a variable.
  let left = 0;
  Object.defineProperty(list, "scrollLeft", { get: () => left, configurable: true });
  const scrollTo = (x: number) => {
    left = x;
    act(() => {
      fireEvent.scroll(list);
    });
  };
  return { list, scrollTo };
}

describe("CarouselControls", () => {
  it("starts on the first review with previous disabled", () => {
    setup();
    expect(screen.getByText("Review 1 of 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous review" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Next review" })).toBeEnabled();
  });

  it("follows the list's scroll position", () => {
    const { scrollTo } = setup();
    scrollTo(100);
    expect(screen.getByText("Review 2 of 3")).toBeInTheDocument();
    scrollTo(200);
    expect(screen.getByText("Review 3 of 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next review" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Previous review" })).toBeEnabled();
  });

  it("clamps overscroll to the valid range", () => {
    const { scrollTo } = setup();
    scrollTo(9999);
    expect(screen.getByText("Review 3 of 3")).toBeInTheDocument();
    scrollTo(-50);
    expect(screen.getByText("Review 1 of 3")).toBeInTheDocument();
  });

  it("scrolls the next slide into view", async () => {
    const { list } = setup();
    const next = list.children[1] as HTMLElement;
    await userEvent.click(screen.getByRole("button", { name: "Next review" }));
    expect(next.scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth", inline: "center", block: "nearest" });
  });

  it("scrolls the previous slide into view", async () => {
    const { list, scrollTo } = setup();
    scrollTo(200);
    await userEvent.click(screen.getByRole("button", { name: "Previous review" }));
    expect(list.children[1].scrollIntoView).toHaveBeenCalled();
  });

  it("renders without error when the target list is missing", () => {
    render(<CarouselControls targetId="missing" count={2} />);
    expect(screen.getByText("Review 1 of 2")).toBeInTheDocument();
  });
});
