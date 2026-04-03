import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

type CategoryData = {
  category: string;
  label: string;
  cover: string;
  images: string[];
  count: number;
};

const CATEGORIES: CategoryData[] = [
  {
    category: "HOME",
    label: "Home",
    cover: "/portfolio/home_2.jpeg",
    images: [
      "/portfolio/home_2.jpeg",
      "/portfolio/home_1.jpeg",
      "/portfolio/home_3.jpeg",
      "/portfolio/home_4.jpeg",
    ],
    count: 4,
  },
  {
    category: "OFFICE",
    label: "Office",
    cover: "/portfolio/office_1.jpeg",
    images: [
      "/portfolio/office_1.jpeg",
      "/portfolio/office_2.jpeg",
      "/portfolio/office_3.jpeg",
      "/portfolio/office_4.jpeg",
    ],
    count: 4,
  },
  {
    category: "FLAT",
    label: "Flat",
    cover: "/portfolio/flat_3.jpeg",
    images: [
      "/portfolio/flat_3.jpeg",
      "/portfolio/flat_4.jpeg",
      "/portfolio/flat_2.jpeg",
      "/portfolio/flat_1.jpeg",
      "/portfolio/flat_5.jpeg",
    ],
    count: 5,
  },
  {
    category: "CLUBS AND CAFES",
    label: "Clubs & Cafes",
    cover: "/portfolio/clubs_2.jpeg",
    images: [
      "/portfolio/clubs_2.jpeg",
      "/portfolio/clubs_1.jpeg",
      "/portfolio/clubs_3.jpeg",
    ],
    count: 3,
  },
];

type LightboxState = {
  category: CategoryData;
  activeIndex: number;
} | null;

export function Portfolio() {
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const openLightbox = (category: CategoryData, index = 0) => {
    setLightbox({ category, activeIndex: index });
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightbox(null);
    document.body.style.overflow = "unset";
  };

  const prev = () => {
    if (!lightbox) return;
    const newIndex = (lightbox.activeIndex - 1 + lightbox.category.images.length) % lightbox.category.images.length;
    setLightbox({ ...lightbox, activeIndex: newIndex });
  };

  const next = () => {
    if (!lightbox) return;
    const newIndex = (lightbox.activeIndex + 1) % lightbox.category.images.length;
    setLightbox({ ...lightbox, activeIndex: newIndex });
  };

  // Keyboard navigation
  useEffect(() => {
    if (!lightbox) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightbox]);

  // Scroll thumbnail into view when activeIndex changes
  useEffect(() => {
    if (!scrollRef.current || lightbox === null) return;
    const thumbs = scrollRef.current.querySelectorAll<HTMLButtonElement>(".thumb-item");
    thumbs[lightbox.activeIndex]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [lightbox?.activeIndex]);

  return (
    <section id="portfolio" className="py-24 bg-charcoal-900 w-full">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gold font-sans font-medium tracking-[0.2em] uppercase text-sm mb-4">
              Our Portfolio
            </p>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white">
              Spaces Designed for Excellence
            </h3>
          </motion.div>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => openLightbox(cat, 0)}
              className="group cursor-pointer relative overflow-hidden bg-charcoal-950"
            >
              {/* Cover Image */}
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={cat.cover}
                  alt={cat.label}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Dark overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn className="w-10 h-10 text-white" />
                </div>
              </div>

              {/* Category Label */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-5">
                <span className="text-gold text-xs tracking-[0.2em] uppercase font-medium block mb-1">
                  {cat.count} Projects
                </span>
                <h4 className="text-white text-xl font-display font-semibold">{cat.label}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
              <div>
                <p className="text-gold text-xs tracking-widest uppercase font-medium">Our Portfolio</p>
                <h3 className="text-white text-xl font-display font-semibold">{lightbox.category.label}</h3>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-white/50 text-sm font-sans">
                  {lightbox.activeIndex + 1} / {lightbox.category.images.length}
                </span>
                <button
                  onClick={closeLightbox}
                  className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Image */}
            <div className="flex-1 relative flex items-center justify-center min-h-0 px-4 py-4">
              <AnimatePresence mode="wait">
                <motion.img
                  key={lightbox.activeIndex}
                  src={lightbox.category.images[lightbox.activeIndex]}
                  alt={`${lightbox.category.label} - ${lightbox.activeIndex + 1}`}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.25 }}
                  className="max-h-full max-w-full object-contain"
                  style={{ maxHeight: "calc(100vh - 220px)" }}
                />
              </AnimatePresence>

              {/* Prev / Next */}
              {lightbox.category.images.length > 1 && (
                <>
                  <button
                    onClick={prev}
                    className="absolute left-4 w-12 h-12 bg-black/50 border border-white/20 flex items-center justify-center text-white hover:bg-gold hover:border-gold transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={next}
                    className="absolute right-4 w-12 h-12 bg-black/50 border border-white/20 flex items-center justify-center text-white hover:bg-gold hover:border-gold transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Horizontal Thumbnail Strip */}
            <div className="shrink-0 border-t border-white/10 px-6 py-4">
              <div
                ref={scrollRef}
                className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {lightbox.category.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setLightbox({ ...lightbox, activeIndex: idx })}
                    className={`thumb-item shrink-0 w-20 h-16 overflow-hidden border-2 transition-all duration-200 ${
                      idx === lightbox.activeIndex
                        ? "border-gold opacity-100"
                        : "border-transparent opacity-50 hover:opacity-80"
                    }`}
                  >
                    <img src={img} alt={`thumb-${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
