import { Car, Coffee, Flame, Mountain, Snowflake, Sparkles, Utensils, Wifi } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { AmenityIcon, SocialNetwork } from "@/types";
import { FacebookIcon, InstagramIcon, XIcon } from "./SocialIcons";

/**
 * The icons module: resolves the plain keys used in data.ts to icon modules,
 * so content data stays serialisable and free of rendering details.
 */

export const amenityIcons: Record<AmenityIcon, LucideIcon> = {
  spa: Sparkles,
  restaurant: Utensils,
  wifi: Wifi,
  trails: Mountain,
  fireplace: Flame,
  parking: Car,
  breakfast: Coffee,
  ski: Snowflake,
};

export const socialIcons: Record<SocialNetwork, typeof InstagramIcon> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  x: XIcon,
};
