import { describe, expect, it } from "vitest";
import { MAP_DELTA } from "@/constants/map";
import { mapEmbedSrc } from "./map";

describe("mapEmbedSrc", () => {
  const url = new URL(mapEmbedSrc({ lat: 47, lng: 10 }));

  it("points at the OpenStreetMap embed", () => {
    expect(url.origin + url.pathname).toBe("https://www.openstreetmap.org/export/embed.html");
  });

  it("centres the bounding box on the coordinates", () => {
    const [west, south, east, north] = url.searchParams.get("bbox")!.split(",").map(Number);
    expect(west).toBeCloseTo(10 - MAP_DELTA);
    expect(east).toBeCloseTo(10 + MAP_DELTA);
    expect(south).toBeCloseTo(47 - MAP_DELTA / 2);
    expect(north).toBeCloseTo(47 + MAP_DELTA / 2);
  });

  it("drops a marker at the coordinates", () => {
    expect(url.searchParams.get("marker")).toBe("47,10");
  });
});
