import React from "react";
import { motion } from "framer-motion";
import { Award, Users, Clock, CheckCircle } from "lucide-react";

const STATS = [
  { icon: CheckCircle, value: "150+", label: "Projects Completed" },
  { icon: Users, value: "120+", label: "Happy Clients" },
  { icon: Clock, value: "5+", label: "Years Experience" },
  { icon: Award, value: "Free", label: "Consultation & 3D Design*" },
];

export function TrustBar() {
  return (
    <section className="bg-gold w-full py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex flex-col items-center text-center"
              >
                <Icon className="w-6 h-6 text-white/70 mb-2" />
                <span className="text-3xl md:text-4xl font-display font-black text-white leading-none mb-1">
                  {stat.value}
                </span>
                <span className="text-xs font-sans uppercase tracking-widest text-white/75">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
