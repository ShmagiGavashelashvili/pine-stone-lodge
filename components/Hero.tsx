import Image from "next/image";
import heroImage from "@/public/images/hero-alpine-sunrise.jpg";
import { photos, rooms } from "@/data";
import { maxGuests } from "@/lib/stay";
import { BookingBar } from "./BookingBar";
import { SECTION } from "@/constants/sections";

export function Hero() {
  return (
    <section id={SECTION.top} className="focus-light relative flex min-h-svh flex-col text-white">
      <Image
        src={heroImage}
        alt={photos.hero.alt}
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/50 to-black/65" aria-hidden />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-10 pt-28 md:px-8">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-white/80">
          Boutique mountain hotel · 2,000m
        </p>
        <h1 className="max-w-3xl font-serif text-5xl leading-[1.05] md:text-7xl">
          Where the Mountains Meet Comfort
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/85 md:text-xl">
          Twelve wood-and-stone rooms, a fire lit every evening and trails that start at the front door.
        </p>
      </div>

      <div className="relative mx-auto w-full max-w-5xl px-5 pb-8 md:px-8 md:pb-12">
        <BookingBar maxGuests={maxGuests(rooms)} />
      </div>
    </section>
  );
}
