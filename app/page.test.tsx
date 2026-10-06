import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { navLinks } from "@/data";
import Home from "./page";

describe("Home page", () => {
  it("has an element for every in-page link target", () => {
    const { container } = render(<Home />);
    const hrefs = [...navLinks.map((l) => l.href), "#booking", "#top"];
    for (const href of hrefs) expect(container.querySelector(href), href).not.toBeNull();
  });

  it("renders the landmarks once", () => {
    render(<Home />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });
});
