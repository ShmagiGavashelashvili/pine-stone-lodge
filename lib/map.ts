import { MAP_DELTA } from "@/constants/map";

/** OpenStreetMap embed URL centred on the given coordinates, with a marker. */
export function mapEmbedSrc({ lat, lng }: { lat: number; lng: number }): string {
  return (
    `https://www.openstreetmap.org/export/embed.html?bbox=${lng - MAP_DELTA},${lat - MAP_DELTA / 2},${lng + MAP_DELTA},${lat + MAP_DELTA / 2}` +
    `&layer=mapnik&marker=${lat},${lng}`
  );
}
