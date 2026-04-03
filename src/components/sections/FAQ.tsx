import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "Can I get an exact price for the construction project from the civil contractor?",
    a: "Yes, if you have finalised the plan and exact materials, it is possible to calculate the exact price. We provide a detailed cost estimate after the initial site visit and requirement discussion.",
  },
  {
    q: "Can I get a free consultation service from Sanvi Creation?",
    a: "Yes, Sanvi Creation provides free consultation for the initial meeting. We believe in understanding your needs thoroughly before proposing any solution.",
  },
  {
    q: "Does Sanvi Creation in Achheja, Dadri provide plumbing and electrical services as well?",
    a: "While most civil contractors do provide plumbing and electrical services too, it is best to contact Sanvi Creation directly to get clarity about the same based on your specific project requirements.",
  },
  {
    q: "Will the contractor show a 3D design of the project?",
    a: "Yes, Sanvi Creation may agree to show you a 3D design of the project before commencing with the work. However, they may charge a nominal fee for the same depending on the scope of the project.",
  },
  {
    q: "How can I locate Sanvi Creation in Achheja, Dadri?",
    a: "Sanvi Creation in Achheja, Dadri is located Near KRBL Rice Mill, Achheja, Dadri, Greater Noida. You can also find us on JustDial or call us directly at 9718303045 / 7905874686.",
  },
  {
    q: "Which areas does Sanvi Creation serve?",
    a: "We serve all major areas across Delhi NCR including Greater Noida, Noida, Ghaziabad, Delhi, Dadri, and surrounding regions. Contact us to discuss your project location.",
  },
];

function FAQItem({ q, a, isOpen, onClick }: { q: string; a: string; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-white/10">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className={`font-sans font-medium text-sm md:text-base pr-6 transition-colors duration-200 ${isOpen ? "text-gold" : "text-white/85 group-hover:text-white"}`}>
          {q}
        </span>
        <span className="shrink-0 w-7 h-7 border border-white/20 flex items-center justify-center text-white/50 group-hover:border-gold group-hover:text-gold transition-colors">
          {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-white/55 font-sans font-light text-sm leading-relaxed pr-10">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-charcoal-950 w-full">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

          {/* Left label */}
          <div className="lg:col-span-2">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold font-sans font-medium tracking-[0.2em] uppercase text-sm mb-4"
            >
              Got Questions?
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="text-4xl md:text-5xl font-display font-bold text-white leading-tight"
            >
              Frequently Asked Questions
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-white/50 font-sans font-light text-sm leading-relaxed mt-6"
            >
              Everything you need to know before starting your project with us.
              Still have questions?{" "}
              <a href="tel:9718303045" className="text-gold hover:underline">Call us directly.</a>
            </motion.p>
          </div>

          {/* Right FAQs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3"
          >
            {FAQS.map((faq, i) => (
              <FAQItem
                key={i}
                q={faq.q}
                a={faq.a}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
