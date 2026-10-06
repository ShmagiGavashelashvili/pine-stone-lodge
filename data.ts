import type {
  Amenity,
  NavLink,
  Photo,
  Room,
  Stat,
  Testimonial,
} from "./types";
import { SECTION } from "@/constants/sections";
import { sectionHref } from "@/lib/sections";

export const hotel = {
  name: "Pine & Stone Lodge",
  address: "Bergstrasse 12, 6764 Lech am Arlberg, Austria",
  phone: "+43 5583 000 000",
  email: "stay@pineandstone.example",
  coordinates: { lat: 47.2086, lng: 10.1409 },
  social: [
    { network: "instagram", label: "Instagram", href: "https://instagram.com" },
    { network: "facebook", label: "Facebook", href: "https://facebook.com" },
    { network: "x", label: "X", href: "https://x.com" },
  ],
} as const;

export const navLinks: NavLink[] = [
  { label: "Rooms", href: sectionHref(SECTION.rooms) },
  { label: "Amenities", href: sectionHref(SECTION.amenities) },
  { label: "Gallery", href: sectionHref(SECTION.gallery) },
  { label: "Contact", href: sectionHref(SECTION.contact) },
];

export const stats: Stat[] = [
  { value: "12", label: "Rooms" },
  { value: "4.9", label: "Guest rating" },
  { value: "2,000m", label: "Altitude" },
];

const photo = (
  file: string,
  alt: string,
  width: number,
  height: number,
): Photo => ({ src: `/images/${file}.jpg`, alt, width, height });

export const photos = {
  hero: photo("hero-alpine-sunrise", "Alpine lodge at sunrise above a sea of peaks", 2400, 1600),
  about: photo("about-valley-cabin", "A timber chalet in a green alpine valley", 1400, 2100),
  cta: photo("cta-log-cabin", "Log cabin beneath snow-capped mountains", 2400, 1600),
  standard: photo("room-standard", "Standard room with stone feature wall and round mirror", 1400, 2100),
  deluxe: photo("room-deluxe", "Deluxe attic room with pine panelling and arched window", 1600, 1067),
  suite: photo("room-suite", "Suite living room with stone fireplace", 1600, 1067),
  stove: photo("cabin-stove", "Cabin lounge with a hanging fireplace and forest views", 1600, 1067),
  stoneFireplace: photo("cabin-stone-fireplace", "Log-walled lounge with a stone fireplace", 1600, 1067),
  bearPillow: photo("cabin-bear-pillow", "Reading chair by a wood stove", 1600, 1067),
  dining: photo("cabin-dining", "Rustic timber dining nook by a window", 1600, 1067),
  trailMeadow: photo("trail-meadow", "Hiking trail through a mountain meadow", 1600, 1067),
  trailValley: photo("trail-valley", "Trail climbing through pines toward a peak", 1600, 1067),
};

export const rooms: Room[] = [
  {
    id: "standard",
    name: "Standard",
    tagline: "Stone, linen and quiet",
    description:
      "A calm retreat with a hand-laid stone wall, soft linen and a window that frames the pines. Ideal for solo travellers and couples.",
    sizeSqm: 24,
    maxGuests: 2,
    pricePerNight: 180,
    bed: "Queen bed",
    photos: [photos.standard, photos.bearPillow, photos.stove],
    features: [
      "Queen bed with linen bedding",
      "Stone feature wall",
      "Work desk",
      "Rain shower",
      "Free Wi-Fi",
      "Complimentary breakfast",
    ],
  },
  {
    id: "deluxe",
    name: "Deluxe",
    tagline: "Pine-clad and sun-filled",
    description:
      "Under a vaulted pine ceiling, an arched window floods the room with morning light. Room for two beds and a reading nook.",
    sizeSqm: 36,
    maxGuests: 3,
    pricePerNight: 260,
    bed: "King bed + single",
    photos: [photos.deluxe, photos.dining, photos.bearPillow],
    features: [
      "King bed plus daybed",
      "Vaulted pine ceiling",
      "Reading nook and desk",
      "Soaking tub",
      "Mountain-view window",
      "Complimentary breakfast",
    ],
  },
  {
    id: "suite",
    name: "Suite",
    tagline: "Fireside, with room to spread out",
    description:
      "Our largest room pairs a separate living area and stone fireplace with a private terrace facing the peaks.",
    sizeSqm: 58,
    maxGuests: 4,
    pricePerNight: 420,
    bed: "King bed + sofa bed",
    photos: [photos.suite, photos.stoneFireplace, photos.stove],
    features: [
      "Separate living room",
      "Wood-burning fireplace",
      "Private terrace",
      "King bed and sofa bed",
      "Soaking tub and rain shower",
      "Welcome hamper and breakfast",
    ],
  },
];

export const amenities: Amenity[] = [
  { id: "spa", label: "Spa", description: "Sauna, steam room and massages", icon: "spa" },
  { id: "restaurant", label: "Restaurant", description: "Alpine seasonal dining", icon: "restaurant" },
  { id: "wifi", label: "Free Wi-Fi", description: "Fast and reliable throughout", icon: "wifi" },
  { id: "trails", label: "Hiking Trails", description: "Marked trails from the door", icon: "trails" },
  { id: "fireplace", label: "Fireplace", description: "A fire lit in the lounge daily", icon: "fireplace" },
  { id: "parking", label: "Parking", description: "Free covered parking", icon: "parking" },
  { id: "breakfast", label: "Breakfast", description: "Fresh and local, every morning", icon: "breakfast" },
  { id: "ski", label: "Ski Storage", description: "Heated boot and ski room", icon: "ski" },
];

export const galleryPhotos: Photo[] = [
  photos.hero,
  photos.stove,
  photos.trailMeadow,
  photos.deluxe,
  photos.about,
  photos.stoneFireplace,
  photos.trailValley,
  photos.standard,
  photos.dining,
  photos.cta,
  photos.suite,
  photos.bearPillow,
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Hannah Weiss",
    location: "Munich, Germany",
    rating: 5,
    quote:
      "We woke to snow on the peaks and the smell of fresh bread. The fireplace lounge became our favourite place for the whole week.",
    avatar: { src: "/images/avatar-1.jpg", alt: "Portrait of Hannah Weiss", width: 400, height: 500 },
  },
  {
    id: "t2",
    name: "Daniel Ortiz",
    location: "Madrid, Spain",
    rating: 5,
    quote:
      "Beautifully designed and genuinely calm. The staff arranged a sunrise hike and had breakfast waiting when we got back.",
    avatar: { src: "/images/avatar-2.jpg", alt: "Portrait of Daniel Ortiz", width: 400, height: 267 },
  },
  {
    id: "t3",
    name: "Lukas Brandt",
    location: "Zurich, Switzerland",
    rating: 4,
    quote:
      "A perfect long weekend. The Deluxe room is warm, quiet and full of light, and the restaurant is a real highlight.",
    avatar: { src: "/images/avatar-3.jpg", alt: "Portrait of Lukas Brandt", width: 400, height: 533 },
  },
];

export const directions: { mode: string; text: string }[] = [
  { mode: "By car", text: "90 minutes from Innsbruck via the A12 and S16. Free parking on site." },
  { mode: "By train", text: "Take the train to St. Anton, then a 20 minute shuttle (we'll arrange it)." },
  { mode: "By air", text: "Fly into Innsbruck (INN) or Zurich (ZRH), then transfer by road or rail." },
];
