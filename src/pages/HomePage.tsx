import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Camera, Waves, TreePine, Star } from "lucide-react";
import heroImg from "@/assets/hero-hotel.jpg";
import poolImg from "@/assets/pool-area.jpg";
import miniStreetImg from "@/assets/mini-street.jpg";
import windmillImg from "@/assets/windmill-tulips.jpg";
import diningImg from "@/assets/dining.jpg";
import ParticleOverlay from "@/components/ParticleOverlay";
import ScrollReveal from "@/components/ScrollReveal";

const HomePage = () => (
  <main>
    {/* Hero Section */}
    <section className="relative h-screen min-h-[700px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Holland Hotel at golden hour with Dutch colorful houses, pool and windmill"
          className="w-full h-full object-cover animate-kenburns"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-emerald/40 via-emerald/20 to-emerald/70" />
        {/* Subtle animated ripple overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3" style={{ animation: "ripple 4s ease-in-out infinite" }}>
          <div className="w-full h-full bg-gradient-to-t from-sky/10 to-transparent" />
        </div>
      </div>

      <ParticleOverlay />

      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="label-gold mb-6 shimmer-gold"
        >
          ✦ An Exclusive Dutch Resort Experience ✦
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-cream leading-tight max-w-5xl mb-6"
        >
          Holland Hotel
          <span className="block text-gold-light text-3xl md:text-4xl lg:text-5xl font-light italic mt-2">
            Where Dutch Charm Meets Timeless Nature
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-cream/70 font-body text-lg md:text-xl max-w-2xl mb-10"
        >
          An exclusive sanctuary for adventure, relaxation, romance, and unforgettable moments.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link to="/contact" className="btn-book">Book Your Stay</Link>
          <Link to="/rooms" className="btn-outline-luxury">Explore Rooms</Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 border-2 border-cream/40 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-gold rounded-full" />
        </div>
      </motion.div>
    </section>

    {/* Instagramable Spots Preview */}
    <section className="section-padding bg-card">
      <ScrollReveal>
        <div className="text-center mb-16">
          <p className="label-gold mb-3">Discover</p>
          <h2 className="heading-section">Our Most Instagramable Spots</h2>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {[
          { img: miniStreetImg, title: "Miniature Dutch Village", desc: "Colorful houses, red phone booth & photo arch", icon: Camera },
          { img: poolImg, title: "Infinity Pool Paradise", desc: "Crystal waters surrounded by Dutch gardens", icon: Waves },
          { img: windmillImg, title: "Windmill & Tulip Fields", desc: "Iconic Dutch scenery at golden hour", icon: TreePine },
        ].map((spot, i) => (
          <ScrollReveal key={spot.title} delay={i * 0.15}>
            <div className="group relative overflow-hidden rounded-lg cursor-pointer">
              <img
                src={spot.img}
                alt={spot.title}
                className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <spot.icon size={20} className="text-gold mb-2" />
                <h3 className="font-heading text-xl font-bold text-cream">{spot.title}</h3>
                <p className="text-cream/70 text-sm font-body">{spot.desc}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>

    {/* Luxury Teaser */}
    <section className="section-padding bg-emerald text-cream relative overflow-hidden">
      <ParticleOverlay />
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <ScrollReveal>
          <p className="label-gold mb-4">The Experience</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-cream mb-6">
            More Than a Stay —
            <span className="text-gold-light italic"> A Journey</span>
          </h2>
          <p className="text-cream/70 font-body leading-relaxed mb-8">
            Staying at Holland Hotel offers the perfect blend of adventure and deep relaxation. Our beautiful Dutch-inspired architecture pampers the eyes while providing ultimate comfort. World-class facilities, a signature restaurant, and warm service make every moment exceptional.
          </p>
          <Link to="/about" className="btn-book">Discover Our Story</Link>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <div className="relative">
            <img src={diningImg} alt="Holland Hotel fine dining" className="rounded-lg shadow-2xl" loading="lazy" />
            <div className="absolute -bottom-6 -left-6 bg-gold p-6 rounded-lg shadow-xl">
              <div className="flex items-center gap-2">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="hsl(var(--emerald))" className="text-emerald" />)}
              </div>
              <p className="text-emerald font-heading font-bold text-sm mt-1">Exceptional Experience</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* Social Preview */}
    <section className="section-padding bg-card">
      <ScrollReveal>
        <div className="text-center mb-12">
          <p className="label-gold mb-3">Follow Our Journey</p>
          <h2 className="heading-section">@HollandHotel</h2>
        </div>
      </ScrollReveal>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-5xl mx-auto">
        {[heroImg, poolImg, miniStreetImg, windmillImg].map((img, i) => (
          <ScrollReveal key={i} delay={i * 0.1}>
            <div className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer">
              <img src={img} alt="Holland Hotel Instagram" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-emerald/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Camera className="text-cream" size={28} />
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  </main>
);

export default HomePage;
