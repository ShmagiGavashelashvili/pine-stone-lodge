import { rooms } from "@/data";
import { SectionHeading } from "./SectionHeading";
import { RoomList } from "./RoomList";
import { SECTION } from "@/constants/sections";

export function Rooms() {
  return (
    <section id={SECTION.rooms} className="bg-stone/40 py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Rooms"
          title="Three ways to stay"
          intro="Every room is panelled in local wood, dressed in linen and opens onto the mountains."
        />
        <RoomList rooms={rooms} />
      </div>
    </section>
  );
}
