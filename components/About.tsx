import Image from "next/image";
import { photos, stats } from "@/data";
import { Reveal } from "./Reveal";
import { SECTION } from "@/constants/sections";

export function About() {
  return (
    <section id={SECTION.about} className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-clay">Our story</p>
          <h2 className="font-serif text-4xl text-pine md:text-5xl">A quiet place, high above the valley</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/75">
            <p>
              Pine &amp; Stone Lodge began as a family hut for hikers and grew, slowly, into a small hotel
              with big views. We built it from local timber and hand-laid stone, and we kept it small on
              purpose.
            </p>
            <p>
              Here the days follow the light: coffee on the terrace, a trail before lunch, the spa by
              late afternoon and a fire in the lounge when the peaks turn gold.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src={photos.about.src}
              alt={photos.about.alt}
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <dl className="mt-16 grid grid-cols-3 divide-x divide-stone border-y border-stone py-8 md:mt-24">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col px-2 text-center">
              <dt className="order-2 mt-1 text-xs uppercase tracking-widest text-ink/75 md:text-sm">
                {stat.label}
              </dt>
              <dd className="font-serif text-3xl text-pine md:text-5xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
