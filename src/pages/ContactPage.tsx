import { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle, Facebook, Instagram, Youtube, Send } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import ParticleOverlay from "@/components/ParticleOverlay";
import hotelExterior from "@/assets/hotel-exterior.jpg";

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", date: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your reservation request! Our team will contact you within 24 hours.");
    setFormData({ name: "", email: "", phone: "", date: "", message: "" });
  };

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[300px] overflow-hidden">
        <img src={hotelExterior} alt="Contact Holland Hotel" className="w-full h-full object-cover animate-kenburns" />
        <div className="absolute inset-0 bg-gradient-to-b from-emerald/50 to-emerald/80" />
        <ParticleOverlay />
        <div className="absolute inset-0 flex items-center justify-center text-center z-20 px-6">
          <div>
            <p className="label-gold mb-4 shimmer-gold">Get in Touch</p>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-cream">Contact & Reservations</h1>
          </div>
        </div>
      </section>

      {/* Form & Info */}
      <section className="section-padding max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <ScrollReveal>
            <p className="label-gold mb-4">Reservation Request</p>
            <h2 className="heading-section mb-8">Book Your Stay</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { key: "name", label: "Full Name", type: "text" },
                { key: "email", label: "Email Address", type: "email" },
                { key: "phone", label: "Phone / WhatsApp", type: "tel" },
                { key: "date", label: "Preferred Date", type: "date" },
              ].map(({ key, label, type }) => (
                <div key={key}>
                  <label className="block text-sm font-body font-medium text-foreground mb-2">{label}</label>
                  <input
                    type={type}
                    value={formData[key as keyof typeof formData]}
                    onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground font-body focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition"
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-body font-medium text-foreground mb-2">Special Requests</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground font-body focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition resize-none"
                />
              </div>
              <button type="submit" className="btn-book w-full flex items-center justify-center gap-2">
                <Send size={16} /> Send Reservation Request
              </button>
            </form>
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal delay={0.2}>
            <p className="label-gold mb-4">Contact Information</p>
            <h2 className="heading-section mb-8">We're Here For You</h2>
            <div className="space-y-6 mb-10">
              {[
                { icon: Clock, title: "24-Hour Reception", text: "Available around the clock for your every need." },
                { icon: Phone, title: "Phone", text: "+31 20 123 4567" },
                { icon: MessageCircle, title: "WhatsApp", text: "+31 6 1234 5678" },
                { icon: Mail, title: "Email", text: "reservations@hollandhotel.com" },
                { icon: MapPin, title: "Address", text: "Keizersgracht 123, Amsterdam, Netherlands" },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-start gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="font-body font-semibold text-foreground text-sm">{title}</h3>
                    <p className="text-muted-foreground text-sm">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="mb-10">
              <p className="label-gold mb-4">Follow Our Journey</p>
              <div className="flex gap-4">
                {[
                  { icon: Facebook, label: "Facebook", color: "hover:bg-blue-600" },
                  { icon: Instagram, label: "Instagram", color: "hover:bg-pink-600" },
                  { icon: Youtube, label: "YouTube", color: "hover:bg-red-600" },
                ].map(({ icon: Icon, label, color }) => (
                  <a key={label} href="#" className={`flex items-center gap-2 px-5 py-3 rounded-lg border border-border bg-card ${color} hover:text-cream hover:border-transparent transition-all duration-300`}>
                    <Icon size={18} />
                    <span className="text-sm font-body font-medium">{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Map */}
      <section className="h-96 relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2435.8!2d4.8875!3d52.37!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTLCsDIyJzEyLjAiTiA0wrA1MycxNS4wIkU!5e0!3m2!1sen!2snl!4v1"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          title="Holland Hotel Location"
          className="grayscale hover:grayscale-0 transition-all duration-700"
        />
      </section>
    </main>
  );
};

export default ContactPage;
