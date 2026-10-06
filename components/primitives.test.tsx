import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { amenityIcons, socialIcons } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { FacebookIcon, InstagramIcon, XIcon } from "./SocialIcons";
import { amenities, hotel } from "@/data";

describe("SectionHeading", () => {
  it("renders eyebrow, title and optional intro", () => {
    render(<SectionHeading eyebrow="Rooms" title="Three ways" intro="Intro text" />);
    expect(screen.getByText("Rooms")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Three ways" })).toBeInTheDocument();
    expect(screen.getByText("Intro text")).toBeInTheDocument();
  });

  it("omits the intro when not given", () => {
    const { container } = render(<SectionHeading eyebrow="e" title="t" />);
    expect(container.querySelectorAll("p")).toHaveLength(1);
  });

  it("centres by default and left-aligns on request", () => {
    const { container, rerender } = render(<SectionHeading eyebrow="e" title="t" />);
    expect(container.firstChild).toHaveClass("text-center");
    rerender(<SectionHeading eyebrow="e" title="t" align="left" />);
    expect(container.firstChild).toHaveClass("text-left");
    expect(container.firstChild).not.toHaveClass("text-center");
  });
});

describe("Reveal", () => {
  it("renders its children and className", () => {
    render(
      <Reveal className="extra">
        <p>hello</p>
      </Reveal>,
    );
    expect(screen.getByText("hello").parentElement).toHaveClass("extra");
  });

  it("starts hidden and offset so it can animate in", () => {
    render(
      <Reveal>
        <p>hi</p>
      </Reveal>,
    );
    expect(screen.getByText("hi").parentElement).toHaveStyle({ opacity: "0" });
  });
});

describe("icons", () => {
  it("has an icon for every amenity key used in data", () => {
    for (const a of amenities) expect(amenityIcons[a.icon]).toBeDefined();
  });

  it("has an icon for every social network used in data", () => {
    for (const s of hotel.social) expect(socialIcons[s.network]).toBeDefined();
  });

  it("maps each network to its own icon", () => {
    expect(socialIcons).toEqual({ instagram: InstagramIcon, facebook: FacebookIcon, x: XIcon });
  });
});

describe("SocialIcons", () => {
  it.each([InstagramIcon, FacebookIcon, XIcon])("renders a sized svg that accepts props", (Icon) => {
    const { container } = render(<Icon size={32} aria-hidden />);
    const svg = container.querySelector("svg")!;
    expect(svg).toHaveAttribute("width", "32");
    expect(svg).toHaveAttribute("aria-hidden", "true");
  });

  it("defaults to 20px", () => {
    const { container } = render(<InstagramIcon />);
    expect(container.querySelector("svg")).toHaveAttribute("width", "20");
  });
});
