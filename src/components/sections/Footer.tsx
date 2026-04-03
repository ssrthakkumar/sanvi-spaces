import React from "react";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";

type ServiceValue = "interior-design" | "renovation" | "commercial-spaces" | "custom-furniture";

interface FooterProps {
  onOpenBooking: (service: ServiceValue) => void;
}

const FOOTER_SERVICES: { label: string; value: ServiceValue }[] = [
  { label: "Flat Renovation", value: "renovation" },
  { label: "Interior Design", value: "interior-design" },
  { label: "Commercial Spaces", value: "commercial-spaces" },
  { label: "Custom Furniture", value: "custom-furniture" },
];

function JustDialIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
      <text
        x="12"
        y="17"
        textAnchor="middle"
        fontSize="11"
        fontWeight="800"
        fontFamily="Arial, sans-serif"
        fill="currentColor"
        letterSpacing="-0.5"
      >
        JD
      </text>
    </svg>
  );
}

export function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="lg:col-span-1 flex flex-col items-center text-center">
            <a href="#home" className="block mb-6">
              <img
                src="/logo_original.png"
                alt="Sanvi Creations – Civil Contractor and Interior Designer in Greater Noida"
                className="h-16 w-auto object-contain"
                loading="lazy"
                style={{ filter: "saturate(1.8) contrast(1.25) brightness(1.05)" }}
              />
            </a>
            <p className="text-white/60 text-sm leading-relaxed mb-8">
              Trusted civil contractor and interior design firm serving Greater Noida, Delhi, and Ghaziabad. Renovations, home decor, kitchen design, and more.
            </p>

            {/* Social Icons with Labels — centered */}
            <div className="flex items-start justify-center gap-8">
              <a
                href="https://www.instagram.com/sanvibcreation/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Sanvi Creations on Instagram"
                className="flex flex-col items-center gap-2 group"
              >
                <div className="w-12 h-12 border border-white/10 flex items-center justify-center text-white/60 group-hover:bg-gold group-hover:text-charcoal-950 group-hover:border-gold transition-colors">
                  <Instagram className="w-5 h-5" />
                </div>
                <span className="text-xs text-white/40 group-hover:text-gold transition-colors tracking-wider uppercase">
                  Instagram
                </span>
              </a>

              <a
                href="https://www.justdial.com/Dadri/Sanvi-Creation-Near-By-Krbl-Rice-Mill-Achheja/011PXX11-XX11-240624132418-I6A7_BZDET"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Find Sanvi Creations on JustDial"
                className="flex flex-col items-center gap-2 group"
              >
                <div className="w-12 h-12 border border-white/10 flex items-center justify-center text-white/60 group-hover:bg-gold group-hover:text-charcoal-950 group-hover:border-gold transition-colors font-bold">
                  <JustDialIcon />
                </div>
                <span className="text-xs text-white/40 group-hover:text-gold transition-colors tracking-wider uppercase">
                  Just Dial
                </span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-display text-xl mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#portfolio" className="hover:text-gold transition-colors">Portfolio</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="#faq" className="hover:text-gold transition-colors">FAQ</a></li>
              <li><a href="#testimonials" className="hover:text-gold transition-colors">Testimonials</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-display text-xl mb-6">Services</h4>
            <ul className="space-y-3 text-sm text-white/60">
              {FOOTER_SERVICES.map((svc) => (
                <li key={svc.value}>
                  <button
                    onClick={() => onOpenBooking(svc.value)}
                    className="hover:text-gold transition-colors text-left w-full"
                  >
                    {svc.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-display text-xl mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-gold mr-3 shrink-0" />
                <span>19/20 Royal City, Greater Noida</span>
              </li>
              <li className="flex items-start">
                <Phone className="w-5 h-5 text-gold mr-3 shrink-0" />
                <span>9718303045, 7905874686</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-gold mr-3 shrink-0" />
                <span>sanvibcreation@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} Sanvi Creations. Civil Contractor & Interior Design, Greater Noida. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
