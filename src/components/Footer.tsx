import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-emerald text-cream/80">
    <div className="max-w-7xl mx-auto section-padding pb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div>
          <h3 className="font-heading text-2xl font-bold text-cream mb-4">
            Holland <span className="text-gold italic font-light">Hotel</span>
          </h3>
          <p className="text-sm leading-relaxed text-cream/60 mb-6">
            Where Dutch charm meets timeless nature. An exclusive sanctuary for adventure, relaxation, and unforgettable moments.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center hover:bg-gold hover:border-gold transition-all" aria-label="Facebook"><Facebook size={16} /></a>
            <a href="#" className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center hover:bg-gold hover:border-gold transition-all" aria-label="Instagram"><Instagram size={16} /></a>
            <a href="#" className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center hover:bg-gold hover:border-gold transition-all" aria-label="YouTube"><Youtube size={16} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="label-gold mb-6">Explore</h4>
          {[
            { to: "/about", label: "About Us" },
            { to: "/rooms", label: "Rooms & Suites" },
            { to: "/experiences", label: "Experiences" },
            { to: "/gallery", label: "Gallery" },
            { to: "/contact", label: "Contact" },
          ].map((link) => (
            <Link key={link.to} to={link.to} className="block text-sm text-cream/60 hover:text-gold transition-colors mb-3">
              {link.label}
            </Link>
          ))}
        </div>

        {/* Contact */}
        <div>
          <h4 className="label-gold mb-6">Contact</h4>
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Phone size={16} className="text-gold mt-0.5 shrink-0" />
              <div>
                <p>+31 20 123 4567</p>
                <p className="text-cream/40">24/7 Reception</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail size={16} className="text-gold mt-0.5 shrink-0" />
              <p>reservations@hollandhotel.com</p>
            </div>
            <div className="flex items-start gap-3">
              <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
              <p>Keizersgracht 123, Amsterdam, Netherlands</p>
            </div>
          </div>
        </div>

        {/* Map */}
        <div>
          <h4 className="label-gold mb-6">Find Us</h4>
          <div className="rounded-lg overflow-hidden h-40">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2435.8!2d4.8875!3d52.37!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTLCsDIyJzEyLjAiTiA0wrA1MycxNS4wIkU!5e0!3m2!1sen!2snl!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Holland Hotel Location"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-cream/40">© 2026 Holland Hotel. All rights reserved.</p>
        <p className="text-xs text-cream/40">Designed with elegance & Dutch inspiration</p>
      </div>
    </div>
  </footer>
);

export default Footer;
