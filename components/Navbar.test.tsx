import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { hotel, navLinks } from "@/data";
import { Navbar } from "./Navbar";

const header = () => screen.getByRole("banner");

describe("Navbar", () => {
  it("shows the brand and a link per section plus Book Now", () => {
    render(<Navbar />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getByRole("link", { name: hotel.name })).toHaveAttribute("href", "#top");
    for (const link of navLinks) {
      expect(within(nav).getByRole("link", { name: link.label })).toHaveAttribute("href", link.href);
    }
    expect(within(nav).getByRole("link", { name: "Book Now" })).toHaveAttribute("href", "#booking");
  });

  it("is transparent at the top and solid once scrolled", () => {
    render(<Navbar />);
    expect(header()).toHaveClass("bg-transparent");
    act(() => {
      window.scrollY = 100;
      fireEvent.scroll(window);
    });
    expect(header()).toHaveClass("bg-background/95");
    act(() => {
      window.scrollY = 0;
      fireEvent.scroll(window);
    });
    expect(header()).toHaveClass("bg-transparent");
  });

  it("starts with the mobile menu closed", () => {
    render(<Navbar />);
    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(document.getElementById("mobile-menu")).toBeNull();
  });

  it("opens the mobile menu, focuses its first link and makes the bar solid", async () => {
    render(<Navbar />);
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const menu = document.getElementById("mobile-menu")!;
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    expect(within(menu).getAllByRole("link")).toHaveLength(navLinks.length + 1);
    expect(within(menu).getAllByRole("link")[0]).toHaveFocus();
    expect(header()).toHaveClass("bg-background/95");
  });

  it("closes the menu with the toggle button", async () => {
    render(<Navbar />);
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    await userEvent.click(screen.getByRole("button", { name: "Close menu" }));
    expect(document.getElementById("mobile-menu")).toBeNull();
  });

  it("closes the menu on Escape", async () => {
    render(<Navbar />);
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.keyDown(window, { key: "Escape" });
    expect(document.getElementById("mobile-menu")).toBeNull();
  });

  it("closes the menu after choosing a link", async () => {
    render(<Navbar />);
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    await userEvent.click(within(document.getElementById("mobile-menu")!).getByRole("link", { name: "Rooms" }));
    expect(document.getElementById("mobile-menu")).toBeNull();
  });

  it("closes the menu after tapping Book Now", async () => {
    render(<Navbar />);
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    await userEvent.click(within(document.getElementById("mobile-menu")!).getByRole("link", { name: "Book Now" }));
    expect(document.getElementById("mobile-menu")).toBeNull();
  });

  it("ignores other keys while the menu is open", async () => {
    render(<Navbar />);
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.keyDown(window, { key: "a" });
    expect(document.getElementById("mobile-menu")).not.toBeNull();
  });
});

describe("Navbar keyboard handling", () => {
  it("returns focus to the toggle on Escape", async () => {
    render(<Navbar />);
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    await userEvent.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveFocus();
  });

  it("wraps Tab from the last item to the first while the menu is open", async () => {
    render(<Navbar />);
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const links = within(document.getElementById("mobile-menu")!).getAllByRole("link");
    links[links.length - 1].focus();
    await userEvent.tab();
    expect(screen.getByRole("link", { name: hotel.name })).toHaveFocus();
  });

  it("pulls focus back into the header when Tab is pressed from the page", async () => {
    render(<Navbar />);
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    (document.activeElement as HTMLElement).blur();
    await userEvent.tab();
    expect(screen.getByRole("link", { name: hotel.name })).toHaveFocus();
  });
});
