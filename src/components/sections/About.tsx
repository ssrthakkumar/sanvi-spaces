import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const WHY_CHOOSE = [
  "Customized solutions tailored to each client's requirements",
  "High-quality materials with adherence to industry best practices",
  "Efficient project management for on-time delivery",
  "Free initial consultation — no commitment required",
  "3D design preview available before work begins",
  "Serving Greater Noida, Delhi, Ghaziabad & NCR",
];

export function About() {
  return (
    <section id="about" className="py-24 bg-charcoal-900 w-full">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-sans font-medium tracking-[0.2em] uppercase text-sm mb-4"
          >
            Who We Are
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-4xl md:text-5xl font-display font-bold text-white max-w-3xl leading-tight"
          >
            Sanvi Creation — <span className="italic text-gold">Greater Noida</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left — content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            {/* About */}
            <div>
              <p className="text-white/75 font-sans font-light leading-relaxed text-lg">
                Sanvi Creation is a leading provider of comprehensive contracting and building services, specializing in delivering high-quality solutions for Civil Contractor projects. Our experienced professionals are dedicated to ensuring that every project — regardless of size — is executed with precision and excellence.
              </p>
              <p className="text-white/60 font-sans font-light leading-relaxed mt-4">
                Based in Achheja, Dadri, we are committed to transforming our clients' visions into reality by offering reliable and efficient services that meet their specific needs across Greater Noida, Delhi, and Ghaziabad.
              </p>
            </div>

            {/* Mission */}
            <div>
              <h3 className="text-xl font-display font-semibold text-white mb-3 flex items-center gap-3">
                <span className="w-8 h-px bg-gold inline-block" />
                Our Mission
              </h3>
              <p className="text-white/60 font-sans font-light leading-relaxed">
                To exceed our clients' expectations by delivering top-tier construction and design services. We are driven by a passion for excellence and a commitment to projects that stand the test of time — maintaining the highest standards of quality while ensuring complete customer satisfaction.
              </p>
            </div>

            {/* Expertise */}
            <div>
              <h3 className="text-xl font-display font-semibold text-white mb-3 flex items-center gap-3">
                <span className="w-8 h-px bg-gold inline-block" />
                Our Expertise
              </h3>
              <p className="text-white/60 font-sans font-light leading-relaxed">
                Sanvi Creation is a one-stop solution for all construction needs. Our expertise encompasses apartments, villas, bungalows, residential properties, offices, commercial buildings, and specialized installations. Whether new construction or renovation, our skilled team is equipped to deliver outstanding results at any scale.
              </p>
            </div>
          </motion.div>

          {/* Right — why choose us */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="bg-charcoal-950 border border-white/5 p-8 lg:p-10">
              <h3 className="text-2xl font-display font-bold text-white mb-8">
                Why Choose Sanvi Creation?
              </h3>
              <ul className="space-y-5">
                {WHY_CHOOSE.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-start gap-4"
                  >
                    <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <span className="text-white/70 font-sans font-light leading-relaxed text-sm">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-10 pt-8 border-t border-white/10">
                <p className="text-white/50 text-xs font-sans leading-relaxed">
                  📍 Near KRBL Rice Mill, Achheja, Dadri, Greater Noida, UP<br />
                  ✉ sanvibcreation@gmail.com &nbsp;·&nbsp; 📞 9718303045 / 7905874686
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
