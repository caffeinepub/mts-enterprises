import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { Car, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Fleet", to: "/fleet" },
  { label: "Corporate Tie-Up", to: "/corporate" },
  { label: "Clients", to: "/clients" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;
  const prevPathRef = useRef(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (prevPathRef.current !== pathname) {
    prevPathRef.current = pathname;
    setMenuOpen(false);
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-sm"
      }`}
    >
      {/* Top bar */}
      <div className="bg-navy text-white text-xs py-1.5 px-4 flex justify-end gap-4">
        <a
          href="tel:9053122767"
          className="flex items-center gap-1 hover:text-gold transition-colors"
        >
          <Phone size={11} />
          9053122767
        </a>
        <a
          href="mailto:ketantourtravels055@gmail.com"
          className="hover:text-gold transition-colors hidden sm:block"
        >
          ketantourtravels055@gmail.com
        </a>
      </div>
      {/* Main nav */}
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2" data-ocid="nav.link">
          <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center shadow-sm">
            <Car size={18} className="text-navy" />
          </div>
          <div>
            <p className="font-bold text-navy text-sm leading-tight tracking-wide uppercase">
              MTS Enterprises
            </p>
            <p className="text-[10px] text-muted-foreground tracking-widest uppercase leading-none">
              & Ketan Tour & Travels
            </p>
          </div>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                data-ocid="nav.link"
                className={`px-3 py-2 text-xs font-semibold uppercase tracking-wide transition-colors rounded-md hover:text-gold ${
                  pathname === link.to ? "text-gold" : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden lg:block">
          <Link to="/contact" data-ocid="nav.primary_button">
            <Button className="bg-gold hover:bg-gold-dark text-navy font-bold text-xs uppercase tracking-widest px-5">
              Request A Quote
            </Button>
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="lg:hidden p-2 rounded-md text-foreground hover:text-gold transition-colors"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-border shadow-lg">
          <ul className="flex flex-col py-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  data-ocid="nav.link"
                  className={`block px-6 py-3 text-sm font-medium hover:text-gold hover:bg-secondary transition-colors ${
                    pathname === link.to
                      ? "text-gold font-semibold"
                      : "text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="px-6 py-3">
              <Link to="/contact" data-ocid="nav.primary_button">
                <Button className="w-full bg-gold hover:bg-gold-dark text-navy font-bold text-xs uppercase tracking-widest">
                  Request A Quote
                </Button>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
