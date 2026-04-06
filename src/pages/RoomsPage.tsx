import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Wifi, Tv, Wind, Coffee, Bath, Eye, X } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import ParticleOverlay from "@/components/ParticleOverlay";
import roomPoolImg from "@/assets/room-pool-view.jpg";
import roomParkImg from "@/assets/room-park-view.jpg";
import roomCinemaImg from "@/assets/room-cinema.jpg";
import heroImg from "@/assets/hero-hotel.jpg";

const rooms = [
  { id: 1, name: "Standard View Swimming Pool", img: roomPoolImg, view: "Pool", price: "From €189/night", desc: "Elegant comfort with a stunning infinity pool panorama. Wake to crystal-clear waters reflecting the Dutch sky." },
  { id: 2, name: "Holland Suite View Swimming Pool", img: roomPoolImg, view: "Pool", price: "From €289/night", desc: "Our signature suite blends traditional Dutch elegance with contemporary luxury, overlooking the shimmering pool." },
  { id: 3, name: "Cinema Suite View Swimming Pool", img: roomCinemaImg, view: "Pool", price: "From €349/night", desc: "A private cinematic retreat with premium entertainment and pool views — the ultimate indulgence." },
  { id: 4, name: "115 Selfie View Swimming Pool", img: roomPoolImg, view: "Pool", price: "From €219/night", desc: "Designed for the social traveller — capture the perfect selfie with the pool and Dutch gardens behind you." },
  { id: 5, name: "211 Selfie View Park", img: roomParkImg, view: "Park", price: "From €199/night", desc: "A serene park-view room with lush Dutch gardens stretching beyond your window." },
  { id: 6, name: "114 Selfie View Park", img: roomParkImg, view: "Park", price: "From €199/night", desc: "Wake to birdsong and verdant landscapes from this charming park-facing retreat." },
  { id: 7, name: "113 Selfie View Park", img: roomParkImg, view: "Park", price: "From €189/night", desc: "Tranquil park views with Dutch garden vistas — perfect for nature lovers seeking peace." },
  { id: 8, name: "112 Selfie View Park", img: roomParkImg, view: "Park", price: "From €189/night", desc: "A cosy sanctuary overlooking manicured gardens, tulip beds, and windmill silhouettes." },
];

const amenities = [Wifi, Tv, Wind, Coffee, Bath, Eye];
const amenityLabels = ["WiFi", "Smart TV", "AC", "Minibar", "Luxury Bath", "Scenic View"];

const RoomsPage = () => {
  const [selectedRoom, setSelectedRoom] = useState<typeof rooms[0] | null>(null);

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] overflow-hidden">
        <img src={heroImg} alt="Holland Hotel rooms" className="w-full h-full object-cover animate-kenburns" />
        <div className="absolute inset-0 bg-gradient-to-b from-emerald/50 to-emerald/80" />
        <ParticleOverlay />
        <div className="absolute inset-0 flex items-center justify-center text-center z-20 px-6">
          <div>
            <p className="label-gold mb-4 shimmer-gold">Accommodations</p>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-cream">Rooms & Suites</h1>
          </div>
        </div>
      </section>

      {/* Room Grid */}
      <section className="section-padding max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="label-gold mb-3">Choose Your View</p>
            <h2 className="heading-section">Every Room Tells a Story</h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {rooms.map((room, i) => (
            <ScrollReveal key={room.id} delay={i * 0.08}>
              <div
                className="group bg-card rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer border border-border"
                onClick={() => setSelectedRoom(room)}
              >
                <div className="relative overflow-hidden">
                  <img src={room.img} alt={room.name} className="w-full h-52 object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  <div className="absolute top-3 right-3 bg-gold/90 backdrop-blur-sm text-emerald text-xs font-body font-bold px-3 py-1 rounded-full">
                    {room.view} View
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-bold text-foreground mb-2 leading-tight">{room.name}</h3>
                  <p className="text-muted-foreground text-sm font-body mb-4 line-clamp-2">{room.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-gold font-heading font-bold text-sm">{room.price}</span>
                    <button className="text-xs font-body font-semibold tracking-wider uppercase text-secondary hover:text-gold transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedRoom && (
          <motion.div
            className="fixed inset-0 z-50 bg-emerald/90 backdrop-blur-xl flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedRoom(null)}
          >
            <motion.div
              className="bg-card rounded-xl max-w-3xl w-full overflow-hidden shadow-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img src={selectedRoom.img} alt={selectedRoom.name} className="w-full h-72 md:h-96 object-cover" />
                <button
                  className="absolute top-4 right-4 w-10 h-10 bg-emerald/60 backdrop-blur rounded-full flex items-center justify-center text-cream hover:bg-emerald transition"
                  onClick={() => setSelectedRoom(null)}
                >
                  <X size={20} />
                </button>
                <div className="absolute top-4 left-4 bg-gold/90 backdrop-blur-sm text-emerald text-xs font-bold px-4 py-1.5 rounded-full">
                  {selectedRoom.view} View
                </div>
              </div>
              <div className="p-8">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-2">{selectedRoom.name}</h2>
                <p className="text-gold font-heading font-bold text-lg mb-4">{selectedRoom.price}</p>
                <p className="text-muted-foreground font-body leading-relaxed mb-6">{selectedRoom.desc}</p>
                <div className="flex flex-wrap gap-4 mb-8">
                  {amenities.map((Icon, j) => (
                    <div key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Icon size={16} className="text-gold" />
                      <span className="font-body">{amenityLabels[j]}</span>
                    </div>
                  ))}
                </div>
                <Link to="/contact" className="btn-book w-full text-center block">Book This Room</Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default RoomsPage;
