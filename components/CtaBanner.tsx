import Image from "next/image";
import { photos } from "@/data";
import { Reveal } from "./Reveal";
import { SECTION } from "@/constants/sections";
import { sectionHref } from "@/lib/sections";

export function CtaBanner() {
  return (
    <section className="focus-light relative isolate overflow-hidden py-28 text-center text-white md:py-44">
      <Image
        src={photos.cta.src}
        alt={photos.cta.alt}
        fill
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-black/50" aria-hidden />
      <Reveal className="mx-auto max-w-3xl px-5">
        <h2 className="font-serif text-4xl md:text-6xl">Your Mountain Escape Awaits</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">
          Twelve rooms, one fire, and a view you won&apos;t forget.
        </p>
        <a
          href={sectionHref(SECTION.booking)}
          className="mt-8 inline-block rounded-full bg-clay px-8 py-4 font-semibold text-white transition hover:bg-clay/90"
        >
          Book Your Stay
        </a>
      </Reveal>
    </section>
  );
}
