import { amenities } from "@/data";
import { SECTION } from "@/constants/sections";
import { amenityIcons } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Amenities() {
  return (
    <section id={SECTION.amenities} className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
      <SectionHeading
        eyebrow="Amenities"
        title="Everything you need, nothing you don't"
        intro="Simple comforts, done well."
      />
      <Reveal>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {amenities.map(({ id, label, description, icon }) => {
            const Icon = amenityIcons[icon];
            return (
              <li key={id} className="flex flex-col items-center text-center">
                <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-stone text-pine">
                  <Icon size={28} strokeWidth={1.5} aria-hidden />
                </span>
                <h3 className="font-serif text-xl text-pine">{label}</h3>
                <p className="mt-1 text-sm text-ink/75">{description}</p>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
