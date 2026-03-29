import { Link } from "@tanstack/react-router";
import {
  Car,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Fleet", to: "/fleet" },
  { label: "Corporate Tie-Up", to: "/corporate" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact Us", to: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="bg-navy text-white">
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                <Car size={20} className="text-navy" />
              </div>
              <div>
                <p className="font-bold text-white text-sm uppercase tracking-wide">
                  MTS Enterprises
                </p>
                <p className="text-[10px] text-white/60 uppercase tracking-widest">
                  Ketan Tour & Travels
                </p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Premium corporate transport solutions with GPS-enabled vehicles,
              experienced drivers, and 24/7 availability across the region.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold font-bold text-sm uppercase tracking-widest mb-5">
              Contact Info
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="font-semibold text-white">Ketan Tour & Travels</li>
              <li>
                <a
                  href="tel:9053122767"
                  className="flex items-center gap-2 text-white/70 hover:text-gold transition-colors"
                >
                  <Phone size={14} className="text-gold shrink-0" />
                  +91 9053122767
                </a>
              </li>
              <li>
                <a
                  href="mailto:ketantourtravels055@gmail.com"
                  className="flex items-start gap-2 text-white/70 hover:text-gold transition-colors break-all"
                >
                  <Mail size={14} className="text-gold shrink-0 mt-0.5" />
                  ketantourtravels055@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/70">
                <MapPin size={14} className="text-gold shrink-0 mt-0.5" />
                <span>India – Serving pan-India corporate clients</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold font-bold text-sm uppercase tracking-widest mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    data-ocid="nav.link"
                    className="text-white/70 hover:text-gold text-sm transition-colors flex items-center gap-1"
                  >
                    <span className="text-gold text-xs">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social / CTA */}
          <div>
            <h4 className="text-gold font-bold text-sm uppercase tracking-widest mb-5">
              Social Media
            </h4>
            <div className="flex gap-3 mb-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold flex items-center justify-center transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold flex items-center justify-center transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold flex items-center justify-center transition-colors"
              >
                <Twitter size={16} />
              </a>
            </div>
            <p className="text-white/60 text-xs leading-relaxed">
              Book corporate cabs 24/7. Monthly billing available for registered
              companies.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
          <p>© {year} MTS Enterprises. All Rights Reserved.</p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold transition-colors"
          >
            Built with ❤ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
