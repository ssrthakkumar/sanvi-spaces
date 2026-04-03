import React from "react";
import { motion } from "framer-motion";
import { Hammer, Sofa, Building2, Paintbrush } from "lucide-react";

const SERVICES = [
  {
    id: 1,
    title: "Renovation",
    description: "Complete structural transformations turning outdated layouts into modern, highly functional masterpieces.",
    icon: Hammer,
  },
  {
    id: 2,
    title: "Interior Design",
    description: "Curated aesthetic planning encompassing spatial flow, color palettes, lighting, and premium material selection.",
    icon: Sofa,
  },
  {
    id: 3,
    title: "Commercial Spaces",
    description: "Strategic office and retail environments engineered for productivity, brand identity, and client impression.",
    icon: Building2,
  },
  {
    id: 4,
    title: "Custom Furniture",
    description: "Bespoke cabinetry and furniture pieces crafted to perfectly fit your space's unique dimensions and style.",
    icon: Paintbrush,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
};

export function Services() {
  return (
    <section id="services" className="py-24 bg-charcoal-950 w-full relative overflow-hidden">
      {/* Decorative background panel */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-charcoal-900/50 skew-x-12 translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-16">

          {/* Eye-catching Civil Contractor headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative mb-6"
          >
            {/* Ghost watermark text behind */}
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center text-[clamp(3.5rem,9vw,8rem)] font-display font-black text-white/[0.04] select-none pointer-events-none whitespace-nowrap leading-none"
            >
              CIVIL CONTRACTOR
            </span>

            {/* Visible big headline */}
            <h2 className="relative text-[clamp(2.5rem,7vw,5.5rem)] font-display font-black text-white leading-none tracking-tight">
              Civil{" "}
              <span className="italic text-gold">Contractor</span>
            </h2>
          </motion.div>

          {/* Sub-label */}
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-sans font-medium tracking-[0.2em] uppercase text-sm mb-4"
          >
            Our Expertise
          </motion.p>

          <motion.h3
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-display font-bold text-white/80 max-w-2xl mx-auto"
          >
            Comprehensive Design & Build Services
          </motion.h3>
        </div>

        {/* Service Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                className="group bg-charcoal-900 border border-white/5 p-8 lg:p-10 hover:border-gold/50 transition-colors duration-500 relative"
              >
                <div className="w-14 h-14 bg-charcoal-950 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-gold transition-colors duration-500">
                  <Icon className="w-6 h-6 text-gold group-hover:text-charcoal-950 transition-colors duration-500" />
                </div>
                <h4 className="text-2xl font-display font-semibold text-white mb-4">{service.title}</h4>
                <p className="text-white/60 font-sans font-light leading-relaxed">{service.description}</p>
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gold transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
