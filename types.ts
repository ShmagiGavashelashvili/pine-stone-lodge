import type { LucideIcon } from "lucide-react";

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Room {
  id: string;
  name: string;
  tagline: string;
  description: string;
  sizeSqm: number;
  maxGuests: number;
  pricePerNight: number;
  bed: string;
  photos: Photo[];
  features: string[];
}

export interface Amenity {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  avatar: Photo;
}

export interface Stat {
  value: string;
  label: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface BookingQuery {
  checkIn: string;
  checkOut: string;
  guests: number;
}
