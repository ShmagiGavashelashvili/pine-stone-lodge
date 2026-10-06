import { About } from "@/components/About";
import { Amenities } from "@/components/Amenities";
import { BookingProvider } from "@/components/BookingProvider";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Location } from "@/components/Location";
import { Navbar } from "@/components/Navbar";
import { Rooms } from "@/components/Rooms";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <BookingProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Rooms />
        <Amenities />
        <Gallery />
        <Testimonials />
        <Location />
        <CtaBanner />
      </main>
      <Footer />
    </BookingProvider>
  );
}
