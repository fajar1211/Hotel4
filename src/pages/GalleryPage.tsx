import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import ParticleOverlay from "@/components/ParticleOverlay";
import heroImg from "@/assets/hero-hotel.jpg";
import hotelExterior from "@/assets/hotel-exterior.jpg";
import windmillImg from "@/assets/windmill-tulips.jpg";
import poolImg from "@/assets/pool-area.jpg";
import miniStreetImg from "@/assets/mini-street.jpg";
import romanticImg from "@/assets/romantic-garden.jpg";
import diningImg from "@/assets/dining.jpg";
import roomPoolImg from "@/assets/room-pool-view.jpg";
import roomParkImg from "@/assets/room-park-view.jpg";
import roomCinemaImg from "@/assets/room-cinema.jpg";

const images = [
  { src: heroImg, alt: "Holland Hotel at golden hour" },
  { src: hotelExterior, alt: "Hotel exterior with Dutch gabled houses" },
  { src: windmillImg, alt: "Windmill and tulip fields" },
  { src: poolImg, alt: "Infinity pool with Dutch buildings" },
  { src: miniStreetImg, alt: "Miniature Dutch village street" },
  { src: romanticImg, alt: "Romantic garden bridge at sunset" },
  { src: diningImg, alt: "Fine dining restaurant" },
  { src: roomPoolImg, alt: "Room with pool view" },
  { src: roomParkImg, alt: "Suite with park view" },
  { src: roomCinemaImg, alt: "Cinema suite" },
  { src: hotelExterior, alt: "Hotel gardens at dusk" },
  { src: windmillImg, alt: "Tulips at dawn" },
  { src: poolImg, alt: "Pool at sunset" },
  { src: miniStreetImg, alt: "Phone booth photo spot" },
  { src: romanticImg, alt: "Canal-inspired garden" },
  { src: diningImg, alt: "Dining terrace" },
];

const GalleryPage = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[300px] overflow-hidden">
        <img src={heroImg} alt="Gallery" className="w-full h-full object-cover animate-kenburns" />
        <div className="absolute inset-0 bg-gradient-to-b from-emerald/50 to-emerald/80" />
        <ParticleOverlay />
        <div className="absolute inset-0 flex items-center justify-center text-center z-20 px-6">
          <div>
            <p className="label-gold mb-4 shimmer-gold">Visual Stories</p>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-cream">Gallery</h1>
          </div>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="section-padding max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="label-gold mb-3">Cinematic Moments</p>
            <h2 className="heading-section">Every Frame, a Masterpiece</h2>
          </div>
        </ScrollReveal>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {images.map((img, i) => (
            <ScrollReveal key={i} delay={(i % 4) * 0.05}>
              <div
                className="break-inside-avoid group cursor-pointer overflow-hidden rounded-lg"
                onClick={() => setSelected(i)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className={`w-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110 ${
                    i % 3 === 0 ? "h-72" : i % 3 === 1 ? "h-56" : "h-64"
                  }`}
                  loading="lazy"
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-emerald/95 backdrop-blur-xl flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <button className="absolute top-6 right-6 text-cream/70 hover:text-cream z-10" onClick={() => setSelected(null)}>
              <X size={32} />
            </button>
            <motion.img
              key={selected}
              src={images[selected].src}
              alt={images[selected].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            />
            <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3">
              {images.map((_, i) => (
                <button
                  key={i}
                  className={`w-2 h-2 rounded-full transition-colors ${i === selected ? "bg-gold" : "bg-cream/30"}`}
                  onClick={(e) => { e.stopPropagation(); setSelected(i); }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default GalleryPage;
