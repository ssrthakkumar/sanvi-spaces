import React, { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Rajesh Sharma",
    projectType: "Flat Renovation · Greater Noida",
    text: "Sanvi Creation completely transformed my 3BHK flat. From false ceiling to modular kitchen, every detail was handled with care. The team was punctual, the materials were top quality, and they finished within the agreed time. Very happy with the results!",
    rating: 5,
  },
  {
    id: 2,
    name: "Priya & Arun Gupta",
    projectType: "Home Interior Design · Delhi NCR",
    text: "We were looking for a reliable civil contractor in Greater Noida and Sanvi Creation came highly recommended. The 3D design they showed us before starting gave us full confidence. Our living room and bedrooms look absolutely stunning now.",
    rating: 5,
  },
  {
    id: 3,
    name: "Mohit Verma",
    projectType: "Office Renovation · Ghaziabad",
    text: "Got our office renovated through Sanvi Creation. Professional team, transparent pricing, and excellent WPC cladding work. The space has completely changed and our clients always compliment the interior. Highly recommend for commercial projects.",
    rating: 5,
  },
  {
    id: 4,
    name: "Sunita Yadav",
    projectType: "Kitchen & Home Decor · Dadri",
    text: "I wanted a full kitchen makeover and Sanvi Creation gave me exactly what I envisioned. The free consultation helped me decide the layout and materials. The work quality was excellent and very affordable compared to others in the area.",
    rating: 5,
  },
  {
    id: 5,
    name: "Vikram Singh",
    projectType: "Full Home Construction · Greater Noida",
    text: "Sanvi Creation handled the complete construction of our home near Achheja. From foundation to interiors, everything was done with precision. They coordinated plumbing, electrical, and finishing work seamlessly. Best civil contractor experience I've had.",
    rating: 5,
  },
];

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" }, [
    Autoplay({ delay: 5000, stopOnInteraction: true }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  return (
    <section id="testimonials" className="py-24 bg-charcoal-900 w-full relative">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-16">
          <motion.p
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-sans font-medium tracking-[0.2em] uppercase text-sm mb-4"
          >
            Client Experiences
          </motion.p>
          <motion.h3
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold text-white max-w-2xl"
          >
            What Our Clients Say
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18 }}
            className="text-white/50 font-sans text-sm mt-4 max-w-xl leading-relaxed"
          >
            Real experiences from homeowners and businesses across Greater Noida, Delhi, and Ghaziabad.
          </motion.p>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
          <div className="flex -ml-4">
            {TESTIMONIALS.map((testimonial) => (
              <div
                key={testimonial.id}
                className="flex-[0_0_100%] min-w-0 md:flex-[0_0_60%] lg:flex-[0_0_42%] pl-4"
              >
                <div className="bg-charcoal-950 border border-white/5 p-8 md:p-10 h-full flex flex-col relative">
                  <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5" />

                  <div className="flex gap-1 mb-5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>

                  <p className="text-white/80 font-sans font-light italic leading-relaxed text-base mb-8 flex-grow">
                    "{testimonial.text}"
                  </p>

                  <div className="mt-auto border-t border-white/5 pt-5">
                    <h5 className="text-white font-display font-semibold text-lg">{testimonial.name}</h5>
                    <span className="text-gold text-xs tracking-wider uppercase">{testimonial.projectType}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-start gap-3 mt-10">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => emblaApi?.scrollTo(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === selectedIndex ? "w-8 bg-gold" : "w-2 bg-white/20 hover:bg-white/50"
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
