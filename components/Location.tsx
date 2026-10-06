import { MapPin } from "lucide-react";
import { directions, hotel } from "@/data";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const { lat, lng } = hotel.coordinates;
const delta = 0.03;
const mapSrc =
  `https://www.openstreetmap.org/export/embed.html?bbox=${lng - delta},${lat - delta / 2},${lng + delta},${lat + delta / 2}` +
  `&layer=mapnik&marker=${lat},${lng}`;

export function Location() {
  return (
    <section id="contact" className="bg-stone/40 py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Location & contact"
          title="Find us in the mountains"
          intro="Questions, special requests or directions? Send us a note and we'll reply within a working day."
        />

        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          <Reveal>
            <div className="overflow-hidden rounded-2xl bg-stone">
              <iframe
                title={`Map showing the location of ${hotel.name}`}
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-72 w-full border-0 md:h-96"
              />
            </div>
            <address className="mt-6 flex items-start gap-3 not-italic text-ink/80">
              <MapPin className="mt-1 shrink-0 text-clay" size={20} aria-hidden />
              <span>
                <strong className="block text-pine">{hotel.name}</strong>
                {hotel.address}
              </span>
            </address>
            <dl className="mt-6 space-y-3">
              {directions.map((d) => (
                <div key={d.mode}>
                  <dt className="text-sm font-semibold uppercase tracking-widest text-clay">{d.mode}</dt>
                  <dd className="text-ink/75">{d.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
