import Image from "next/image";
import { Star } from "lucide-react";
import { REVIEWS_LIST_ID } from "@/constants/ids";
import { testimonials } from "@/data";
import { CarouselControls } from "./CarouselControls";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SECTION } from "@/constants/sections";

export function Testimonials() {
  return (
    <section id={SECTION.reviews} className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
      <SectionHeading eyebrow="Guest reviews" title="Kind words from our guests" />
      <Reveal>
        {/* Swipeable scroll-snap carousel on mobile, 3-column grid from md up. */}
        <ul
          id={REVIEWS_LIST_ID}
          aria-label="Guest reviews"
          tabIndex={0}
          className="-mx-5 flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0"
        >
          {testimonials.map((t) => (
            <li
              key={t.id}
              className="w-[85%] shrink-0 snap-center md:w-auto"
            >
              <figure className="flex h-full flex-col rounded-2xl bg-stone/50 p-7">
                <div role="img" aria-label={`${t.rating} out of 5 stars`} className="flex gap-1 text-clay">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} size={18} fill={i < t.rating ? "currentColor" : "none"} aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink/80">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Image
                    src={t.avatar.src}
                    alt={t.avatar.alt}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <span>
                    <span className="block font-semibold text-pine">{t.name}</span>
                    <span className="block text-sm text-ink/75">{t.location}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <CarouselControls targetId={REVIEWS_LIST_ID} count={testimonials.length} />
      </Reveal>
    </section>
  );
}
