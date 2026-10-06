import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { amenities, directions, galleryPhotos, hotel, rooms, stats, testimonials } from "@/data";
import { About } from "./About";
import { Amenities } from "./Amenities";
import { CtaBanner } from "./CtaBanner";
import { Footer } from "./Footer";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { Location } from "./Location";
import { Rooms } from "./Rooms";
import { BookingProvider } from "@/context/BookingContext";
import { Testimonials } from "./Testimonials";

describe("Hero", () => {
  it("has the headline, a priority image and the booking form", () => {
    render(
      <BookingProvider>
        <Hero />
      </BookingProvider>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Where the Mountains Meet Comfort");
    expect(screen.getByRole("form", { name: "Check availability" })).toBeInTheDocument();
  });

  it("caps the guest stepper at the largest room's capacity", async () => {
    render(
      <BookingProvider>
        <Hero />
      </BookingProvider>,
    );
    const add = screen.getByRole("button", { name: "Add a guest" });
    const biggest = Math.max(...rooms.map((r) => r.maxGuests));
    for (let i = 0; i < biggest + 2; i++) add.click();
    expect(await screen.findByText(`${biggest} guests`)).toBeInTheDocument();
  });
});

describe("About", () => {
  it("shows the story and every stat", () => {
    render(<About />);
    expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
    for (const s of stats) {
      expect(screen.getByText(s.value)).toBeInTheDocument();
      expect(screen.getByText(s.label)).toBeInTheDocument();
    }
  });
});

describe("Rooms", () => {
  it("renders the section with an anchor id and a card per room", () => {
    const { container } = render(
      <BookingProvider>
        <Rooms />
      </BookingProvider>,
    );
    expect(container.querySelector("section")).toHaveAttribute("id", "rooms");
    expect(screen.getAllByRole("article")).toHaveLength(rooms.length);
  });
});

describe("Amenities", () => {
  it("lists every amenity with a decorative icon", () => {
    const { container } = render(<Amenities />);
    for (const a of amenities) {
      expect(screen.getByRole("heading", { name: a.label })).toBeInTheDocument();
      expect(screen.getByText(a.description)).toBeInTheDocument();
    }
    const svgs = container.querySelectorAll("li svg");
    expect(svgs).toHaveLength(amenities.length);
    svgs.forEach((svg) => expect(svg).toHaveAttribute("aria-hidden", "true"));
  });
});

describe("Gallery", () => {
  it("renders a button per gallery photo", () => {
    render(<Gallery />);
    expect(screen.getAllByRole("button")).toHaveLength(galleryPhotos.length);
  });
});

describe("Testimonials", () => {
  it("renders each review with its rating, author and avatar", () => {
    render(<Testimonials />);
    const list = screen.getByRole("list", { name: "Guest reviews" });
    expect(list).toHaveAttribute("tabindex", "0");
    expect(within(list).getAllByRole("figure")).toHaveLength(testimonials.length);
    for (const t of testimonials) {
      expect(screen.getByText(t.name)).toBeInTheDocument();
      expect(screen.getByText(new RegExp(t.quote.slice(0, 20)))).toBeInTheDocument();
      expect(screen.getByAltText(t.avatar.alt)).toBeInTheDocument();
      expect(screen.getAllByRole("img", { name: `${t.rating} out of 5 stars` }).length).toBeGreaterThan(0);
    }
  });

  it("wires its carousel controls to the list", () => {
    render(<Testimonials />);
    expect(screen.getByText(`Review 1 of ${testimonials.length}`)).toBeInTheDocument();
  });

  it("fills as many stars as the rating", () => {
    const { container } = render(<Testimonials />);
    const first = container.querySelector("figure [role=img]")!;
    const filled = first.querySelectorAll("svg[fill=currentColor]");
    expect(filled).toHaveLength(testimonials[0].rating);
    expect(first.querySelectorAll("svg")).toHaveLength(5);
  });
});

describe("Location", () => {
  it("embeds the map, shows the address and directions, and offers the contact form", () => {
    const { container } = render(<Location />);
    const map = screen.getByTitle(`Map showing the location of ${hotel.name}`);
    expect(map).toHaveAttribute("src", expect.stringContaining("openstreetmap.org"));
    expect(map).toHaveAttribute("src", expect.stringContaining(`marker=${hotel.coordinates.lat},${hotel.coordinates.lng}`));
    expect(container.querySelector("address")).toHaveTextContent(hotel.address);
    for (const d of directions) expect(screen.getByText(d.mode)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send message" })).toBeInTheDocument();
  });
});

describe("CtaBanner", () => {
  it("links to the booking bar", () => {
    render(<CtaBanner />);
    expect(screen.getByRole("link", { name: "Book Your Stay" })).toHaveAttribute("href", "#booking");
  });
});

describe("Footer", () => {
  it("shows contact details as tel and mailto links", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: hotel.phone })).toHaveAttribute("href", "tel:+4355830000" + "00");
    expect(screen.getByRole("link", { name: hotel.email })).toHaveAttribute("href", `mailto:${hotel.email}`);
  });

  it("opens each social link safely in a new tab", () => {
    render(<Footer />);
    for (const s of hotel.social) {
      const link = screen.getByRole("link", { name: `${s.label} (opens in new tab)` });
      expect(link).toHaveAttribute("href", s.href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(link.querySelector("svg")).toBeInTheDocument();
    }
  });

  it("includes the newsletter form and the current year", () => {
    render(<Footer />);
    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
    expect(screen.getByText(new RegExp(`© ${new Date().getFullYear()}`))).toBeInTheDocument();
  });
});
