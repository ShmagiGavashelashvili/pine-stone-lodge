import type { Metadata } from "next";
import "./globals.css";
import { dmSans, fraunces } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://pine-stone-lodge.vercel.app"),
  title: "Pine & Stone Lodge | Boutique Mountain Hotel",
  description:
    "A boutique mountain hotel at 2,000m. Wood-and-stone rooms, a spa, a fireplace lounge and trails from the door. Check availability and book your stay.",
  openGraph: {
    title: "Pine & Stone Lodge | Where the Mountains Meet Comfort",
    description:
      "A boutique mountain hotel at 2,000m. Check availability and book your stay.",
    type: "website",
    siteName: "Pine & Stone Lodge",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
