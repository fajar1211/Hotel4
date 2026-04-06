import ScrollReveal from "@/components/ScrollReveal";
import ParticleOverlay from "@/components/ParticleOverlay";
import hotelExterior from "@/assets/hotel-exterior.jpg";
import windmillImg from "@/assets/windmill-tulips.jpg";
import poolImg from "@/assets/pool-area.jpg";
import miniStreetImg from "@/assets/mini-street.jpg";
import romanticImg from "@/assets/romantic-garden.jpg";
import diningImg from "@/assets/dining.jpg";
import { Wifi, Clock, Utensils, Sparkles, Heart, Users } from "lucide-react";

const AboutPage = () => (
  <main>
    {/* Hero */}
    <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
      <img src={hotelExterior} alt="Holland Hotel exterior" className="w-full h-full object-cover animate-kenburns" />
      <div className="absolute inset-0 bg-gradient-to-b from-emerald/50 to-emerald/80" />
      <ParticleOverlay />
      <div className="absolute inset-0 flex items-center justify-center text-center z-20 px-6">
        <div>
          <p className="label-gold mb-4 shimmer-gold">Our Story</p>
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-cream">About Holland Hotel</h1>
        </div>
      </div>
    </section>

    {/* Story */}
    <section className="section-padding max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
        <ScrollReveal>
          <p className="label-gold mb-4">A Sanctuary of Dutch Elegance</p>
          <h2 className="heading-section mb-6">More Than Convenience — A Perfect Blend of Adventure & Relaxation</h2>
          <p className="text-muted-foreground font-body leading-relaxed mb-6">
            Staying at Holland Hotel offers more than mere convenience — it is a perfect symphony of adventure and deep relaxation. Our exquisite Dutch-inspired architecture and thoughtful design captivate the eye while enveloping you in supreme comfort.
          </p>
          <p className="text-muted-foreground font-body leading-relaxed">
            Whether your visit is for business, a cherished family holiday, a romantic escape, or an extended sojourn, Holland Hotel delivers experiences of unparalleled distinction. Every detail has been meticulously curated to ensure your stay transcends the ordinary.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <img src={romanticImg} alt="Romantic garden at Holland Hotel" className="rounded-lg shadow-xl" loading="lazy" />
        </ScrollReveal>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
        <ScrollReveal>
          <img src={diningImg} alt="Holland Hotel restaurant" className="rounded-lg shadow-xl order-2 lg:order-1" loading="lazy" />
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="label-gold mb-4">World-Class Amenities</p>
          <h2 className="heading-section mb-6">Exceptional Facilities & Warm Hospitality</h2>
          <p className="text-muted-foreground font-body leading-relaxed mb-8">
            Enjoy world-class facilities, our 24-hour reception, a signature restaurant with exquisite menus inspired by Dutch and international flavours, high-speed WiFi throughout the property, and warm, attentive service that makes you feel truly at home from the moment you arrive.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Clock, label: "24/7 Reception" },
              { icon: Utensils, label: "Fine Dining" },
              { icon: Wifi, label: "High-Speed WiFi" },
              { icon: Sparkles, label: "Spa & Wellness" },
              { icon: Heart, label: "Romantic Getaways" },
              { icon: Users, label: "Family Friendly" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <Icon size={20} className="text-gold shrink-0" />
                <span className="font-body text-sm font-medium text-foreground">{label}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* Photogenic Spots */}
    <section className="section-padding bg-emerald text-cream">
      <ScrollReveal>
        <div className="text-center mb-16">
          <p className="label-gold mb-3">Discover</p>
          <h2 className="font-heading text-4xl font-bold text-cream">Our Photogenic Treasures</h2>
          <p className="text-cream/60 font-body mt-4 max-w-2xl mx-auto">
            From tulip gardens to miniature Dutch streets — every corner of Holland Hotel is an Instagram-worthy masterpiece.
          </p>
        </div>
      </ScrollReveal>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {[
          { img: windmillImg, title: "Tulip Gardens & Windmill Views" },
          { img: miniStreetImg, title: "Miniature Dutch Streets" },
          { img: poolImg, title: "Serene Pool Oasis" },
        ].map((item, i) => (
          <ScrollReveal key={item.title} delay={i * 0.15}>
            <div className="relative overflow-hidden rounded-lg group">
              <img src={item.img} alt={item.title} className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-emerald/90 to-transparent">
                <h3 className="font-heading text-lg font-bold text-cream">{item.title}</h3>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  </main>
);

export default AboutPage;
