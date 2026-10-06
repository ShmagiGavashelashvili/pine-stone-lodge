import { galleryPhotos } from "@/data";
import { GalleryGrid } from "./GalleryGrid";
import { SectionHeading } from "./SectionHeading";
import { SECTION } from "@/constants/sections";

export function Gallery() {
  return (
    <section id={SECTION.gallery} className="bg-stone/40 py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Gallery" title="Life at the lodge" />
        <GalleryGrid photos={galleryPhotos} />
      </div>
    </section>
  );
}
