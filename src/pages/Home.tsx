import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { About } from "@/components/sections/About";
import { Portfolio } from "@/components/sections/Portfolio";
import { Services } from "@/components/sections/Services";
import { FAQ } from "@/components/sections/FAQ";
import { Testimonials } from "@/components/sections/Testimonials";
import { Footer } from "@/components/sections/Footer";
import { BookingModal } from "@/components/booking/BookingModal";

type ServiceValue = "interior-design" | "renovation" | "commercial-spaces" | "custom-furniture";

type BookingState = {
  isOpen: boolean;
  service: ServiceValue;
  title: string;
};

const DEFAULT_BOOKING: BookingState = {
  isOpen: false,
  service: "interior-design",
  title: "Book Your Free Site Visit",
};

export default function Home() {
  const [booking, setBooking] = useState<BookingState>(DEFAULT_BOOKING);

  const openDefault = () =>
    setBooking({ isOpen: true, service: "interior-design", title: "Book Your Free Site Visit" });

  const openFromFooter = (service: ServiceValue) =>
    setBooking({ isOpen: true, service, title: "Book Your Free Consultation" });

  const close = () => setBooking((prev) => ({ ...prev, isOpen: false }));

  return (
    <div className="min-h-screen bg-charcoal-950 text-white font-sans selection:bg-gold selection:text-charcoal-950">
      <Navbar onOpenBooking={openDefault} />

      <main>
        <Hero onOpenBooking={openDefault} />
        <TrustBar />
        <About />
        <Portfolio />
        <Services />
        <FAQ />
        <Testimonials />
      </main>

      <Footer onOpenBooking={openFromFooter} />

      <BookingModal
        isOpen={booking.isOpen}
        onClose={close}
        defaultService={booking.service}
        title={booking.title}
      />
    </div>
  );
}
