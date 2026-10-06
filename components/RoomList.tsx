"use client";

import Image from "next/image";
import { useState } from "react";
import { Maximize2, Users } from "lucide-react";
import { formatShort, nightsBetween } from "@/lib/dates";
import type { Room } from "@/types";
import { useBooking } from "./BookingProvider";
import { Reveal } from "./Reveal";
import { RoomModal } from "./RoomModal";

export function RoomList({ rooms }: { rooms: Room[] }) {
  const { booking } = useBooking();
  const [selected, setSelected] = useState<Room | null>(null);

  const nights = booking ? nightsBetween(booking.checkIn, booking.checkOut) : 0;

  return (
    <>
      {booking && (
        <p
          role="status"
          className="mx-auto mb-10 max-w-xl rounded-full bg-pine px-6 py-3 text-center text-sm text-white md:text-base"
        >
          Your stay: {formatShort(booking.checkIn)} – {formatShort(booking.checkOut)} · {nights}{" "}
          {nights === 1 ? "night" : "nights"} · {booking.guests} {booking.guests === 1 ? "guest" : "guests"}
        </p>
      )}

      <ul className="grid gap-8 md:grid-cols-3">
        {rooms.map((room, i) => {
          const fits = !booking || booking.guests <= room.maxGuests;
          return (
            <li key={room.id}>
              <Reveal delay={i * 0.1} className="h-full">
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl bg-background shadow-sm transition ${
                    fits ? "" : "opacity-60"
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={room.photos[0].src}
                      alt={room.photos[0].alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif text-2xl text-pine">{room.name}</h3>
                    <p className="mt-1 text-ink/75">{room.tagline}</p>
                    <ul className="mt-4 flex gap-5 text-sm text-ink/75">
                      <li className="flex items-center gap-1.5">
                        <Maximize2 size={16} aria-hidden /> {room.sizeSqm} m²
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Users size={16} aria-hidden /> Up to {room.maxGuests} guests
                      </li>
                    </ul>
                    <div className="mt-6 flex flex-1 items-end justify-between gap-4">
                      <div>
                        <p className="font-serif text-3xl text-ink">
                          ${room.pricePerNight}
                          <span className="font-sans text-sm text-ink/75"> / night</span>
                        </p>
                        {booking && fits && nights > 0 && (
                          <p className="text-sm text-pine">
                            ${room.pricePerNight * nights} for {nights} {nights === 1 ? "night" : "nights"}
                          </p>
                        )}
                        {!fits && (
                          <p className="text-sm text-red-700">Sleeps up to {room.maxGuests} guests</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelected(room)}
                        className="rounded-full border border-pine px-5 py-2.5 text-sm font-semibold text-pine transition hover:bg-pine hover:text-white"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <RoomModal room={selected} onClose={() => setSelected(null)} />
    </>
  );
}
