import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Facebook, Instagram, Youtube, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/rooms", label: "Rooms" },
  { to: "/experiences", label: "Experiences" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-emerald/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-2xl font-heading font-bold text-cream tracking-wide">
            Holland
          </span>
          <span className="text-gold font-heading text-2xl font-light italic">Hotel</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="ml-1 opacity-80 group-hover:rotate-45 transition-transform duration-700">
            <path d="M12 2C12 2 8 8 8 14C8 18 10 22 12 22C14 22 16 18 16 14C16 8 12 2 12 2Z" fill="hsl(var(--gold))" opacity="0.8"/>
            <path d="M12 6C12 6 10 10 10 14C10 17 11 20 12 20C13 20 14 17 14 14C14 10 12 6 12 6Z" fill="hsl(var(--cream))" opacity="0.5"/>
          </svg>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-body font-medium tracking-widest uppercase transition-colors duration-300 ${
                location.pathname === link.to
                  ? "text-gold"
                  : "text-cream/80 hover:text-gold"
              }`}
              style={{ letterSpacing: "0.15em" }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Social + Book */}
        <div className="hidden lg:flex items-center gap-4">
          <a href="#" className="text-cream/60 hover:text-gold transition-colors" aria-label="Facebook"><Facebook size={18} /></a>
          <a href="#" className="text-cream/60 hover:text-gold transition-colors" aria-label="Instagram"><Instagram size={18} /></a>
          <a href="#" className="text-cream/60 hover:text-gold transition-colors" aria-label="YouTube"><Youtube size={18} /></a>
          <Link to="/contact" className="btn-book ml-4 text-xs py-2 px-5">Book Now</Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-cream"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-emerald/98 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-lg font-heading ${
                    location.pathname === link.to ? "text-gold" : "text-cream/80"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-4 pt-4">
                <a href="#" className="text-cream/60"><Facebook size={20} /></a>
                <a href="#" className="text-cream/60"><Instagram size={20} /></a>
                <a href="#" className="text-cream/60"><Youtube size={20} /></a>
              </div>
              <Link to="/contact" className="btn-book text-center mt-2">Book Now</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
