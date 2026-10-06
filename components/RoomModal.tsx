"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, X } from "lucide-react";
import { SECTION } from "@/constants/sections";
import { goToSection } from "@/lib/sections";
import type { Room } from "@/types";
import { ModalDialog } from "./ModalDialog";

interface RoomModalProps {
  room: Room | null;
  onClose: () => void;
}

export function RoomModal({ room, onClose }: RoomModalProps) {
  return (
    <ModalDialog
      open={room !== null}
      onClose={onClose}
      labelledBy="room-modal-title"
      className="m-auto w-[min(60rem,calc(100vw-1.5rem))] max-h-[calc(100svh-1.5rem)] overflow-y-auto rounded-2xl bg-background p-0 text-ink backdrop:bg-black/60"
    >
      {/* keyed so the selected photo resets whenever a different room opens */}
      {room && <RoomDetails key={room.id} room={room} onClose={onClose} />}
    </ModalDialog>
  );
}

function RoomDetails({ room, onClose }: { room: Room; onClose: () => void }) {
  const [active, setActive] = useState(0);
  const photo = room.photos[active];

  function reserve() {
    onClose();
    goToSection(SECTION.booking, { block: "center", focus: true });
  }

  return (
    <div className="grid md:grid-cols-2">
      <div className="p-4 md:p-6">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 768px) 30rem, 100vw"
            className="object-cover"
          />
        </div>
        <ul className="mt-3 flex gap-2">
          {room.photos.map((p, i) => (
            <li key={p.src} className="flex-1">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1} of ${room.photos.length}`}
                aria-current={i === active}
                className={`relative block aspect-[4/3] w-full overflow-hidden rounded-lg ring-2 transition ${
                  i === active ? "ring-pine" : "ring-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image src={p.src} alt="" fill sizes="120px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative flex flex-col p-6 md:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-2 transition hover:bg-stone"
        >
          <X size={22} />
        </button>
        <h3 id="room-modal-title" className="pr-10 font-serif text-3xl text-pine">
          {room.name}
        </h3>
        <p className="mt-1 text-ink/75">
          {room.sizeSqm} m² · Up to {room.maxGuests} guests · {room.bed}
        </p>
        <p className="mt-4 text-ink/80">{room.description}</p>

        <h4 className="mt-6 text-sm font-semibold uppercase tracking-widest text-clay">Features</h4>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {room.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm">
              <Check size={16} className="mt-0.5 shrink-0 text-pine" aria-hidden />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-stone pt-6">
          <p className="font-serif text-3xl">
            ${room.pricePerNight}
            <span className="font-sans text-sm text-ink/75"> / night</span>
          </p>
          <button
            type="button"
            onClick={reserve}
            className="rounded-full bg-clay px-6 py-3 font-semibold text-white transition hover:bg-clay/90"
          >
            Reserve this room
          </button>
        </div>
      </div>
    </div>
  );
}
