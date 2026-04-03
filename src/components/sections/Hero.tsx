import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&h=800&fit=crop",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1400&h=800&fit=crop",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&h=800&fit=crop",
];

interface HeroProps {
  onOpenBooking: () => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative h-screen min-h-[600px] w-full bg-charcoal-950 flex items-center justify-center overflow-hidden"
    >
      {/* Background Slider — CSS transitions only, no JS scale repaints */}
      <div className="absolute inset-0 z-0">
        {HERO_IMAGES.map((src, idx) => (
          <div
            key={src}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{ opacity: idx === currentIndex ? 1 : 0 }}
          >
            <img
              src={src}
              alt="Luxury Interior"
              className="w-full h-full object-cover opacity-60"
              loading={idx === 0 ? "eager" : "lazy"}
              fetchPriority={idx === 0 ? "high" : "auto"}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/60 to-black/40" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center mt-20">
        <div className="animate-fade-in">
          <span className="inline-block bg-gold text-white font-sans font-bold tracking-[0.3em] uppercase text-sm md:text-base mb-6 px-6 py-2">
            Sanvi Creations
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-6xl font-display font-bold text-white leading-tight mb-5">
            Your Dreams <br />
            <span className="italic font-light text-white/90">Our Efforts.</span>
          </h1>
          <p className="text-sm md:text-base text-white/70 max-w-xl mx-auto font-sans font-light mb-10">
            Elevate your living and working environments with bespoke interior design and premium renovation services tailored to your vision.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" onClick={onOpenBooking} className="w-full sm:w-auto group">
              Book a Site Visit
              <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })}
              className="w-full sm:w-auto border-white/20 text-white hover:bg-white hover:text-charcoal-950"
            >
              Explore Our Work
            </Button>
          </div>
        </div>
      </div>

      {/* Slider Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex space-x-3">
        {HERO_IMAGES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === currentIndex ? "w-8 bg-gold" : "w-2 bg-white/30 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
