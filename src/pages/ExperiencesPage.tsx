import { Link } from "react-router-dom";
import { Camera, Waves, TreePine, Building, Heart, Users, Briefcase, Home } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import ParticleOverlay from "@/components/ParticleOverlay";
import windmillImg from "@/assets/windmill-tulips.jpg";
import poolImg from "@/assets/pool-area.jpg";
import miniStreetImg from "@/assets/mini-street.jpg";
import romanticImg from "@/assets/romantic-garden.jpg";

const experiences = [
  {
    title: "Tulip Gardens & Windmill Views",
    desc: "Stroll through vibrant tulip fields with a majestic windmill as your backdrop. Every season brings new colours and the most breathtaking golden-hour light.",
    img: windmillImg,
    icon: TreePine,
  },
  {
    title: "Infinity Swimming Pools",
    desc: "Immerse yourself in our crystal-clear infinity pools surrounded by lush Dutch gardens. The perfect spot for sunrise laps or sunset cocktails.",
    img: poolImg,
    icon: Waves,
  },
  {
    title: "Miniature Dutch Village Street",
    desc: "Step into a fairy tale along our charming miniature street — colourful gabled houses, a classic red phone booth, and a decorative arch perfect for Instagram.",
    img: miniStreetImg,
    icon: Building,
  },
  {
    title: "Private Parks & Canal Corners",
    desc: "Wander through our serene private parks and canal-inspired water features. Romantic bridges, lantern-lit paths, and hidden garden nooks await.",
    img: romanticImg,
    icon: Heart,
  },
];

const extras = [
  { icon: Users, label: "Family Entertainment Zones", desc: "Safe play areas and activities for children of all ages." },
  { icon: Heart, label: "Romantic Couple Retreats", desc: "Private dining, sunset tours, and spa packages for two." },
  { icon: Briefcase, label: "Business & Conference", desc: "State-of-the-art meeting rooms with full AV support." },
  { icon: Home, label: "Long-Stay Comfort", desc: "Extended-stay suites with kitchenette and weekly housekeeping." },
];

const ExperiencesPage = () => (
  <main>
    {/* Hero */}
    <section className="relative h-[50vh] min-h-[350px] overflow-hidden">
      <img src={miniStreetImg} alt="Experiences at Holland Hotel" className="w-full h-full object-cover animate-kenburns" />
      <div className="absolute inset-0 bg-gradient-to-b from-emerald/50 to-emerald/80" />
      <ParticleOverlay />
      <div className="absolute inset-0 flex items-center justify-center text-center z-20 px-6">
        <div>
          <p className="label-gold mb-4 shimmer-gold">Experiences</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-cream max-w-4xl">
            Capture Moments That Last Forever
          </h1>
          <p className="text-cream/70 font-body mt-4 text-lg">Our Most Instagramable Spots</p>
        </div>
      </div>
    </section>

    {/* Main Experiences */}
    <section className="section-padding max-w-6xl mx-auto">
      {experiences.map((exp, i) => (
        <ScrollReveal key={exp.title}>
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24 ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}>
            <div className={i % 2 === 1 ? "lg:order-2" : ""}>
              <div className="flex items-center gap-3 mb-4">
                <exp.icon size={24} className="text-gold" />
                <p className="label-gold">{`Experience ${String(i + 1).padStart(2, "0")}`}</p>
              </div>
              <h2 className="heading-section mb-6">{exp.title}</h2>
              <p className="text-muted-foreground font-body leading-relaxed mb-8">{exp.desc}</p>
              <Link to="/gallery" className="btn-book text-xs">View Gallery</Link>
            </div>
            <div className={i % 2 === 1 ? "lg:order-1" : ""}>
              <div className="relative group overflow-hidden rounded-lg">
                <img src={exp.img} alt={exp.title} className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <div className="absolute top-4 right-4 w-12 h-12 bg-gold/80 backdrop-blur rounded-full flex items-center justify-center">
                  <Camera size={20} className="text-emerald" />
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      ))}
    </section>

    {/* Extra Categories */}
    <section className="section-padding bg-emerald text-cream">
      <ScrollReveal>
        <div className="text-center mb-16">
          <p className="label-gold mb-3">For Every Guest</p>
          <h2 className="font-heading text-4xl font-bold text-cream">Tailored Experiences</h2>
        </div>
      </ScrollReveal>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {extras.map((item, i) => (
          <ScrollReveal key={item.label} delay={i * 0.1}>
            <div className="text-center p-8 border border-cream/10 rounded-lg hover:border-gold/40 transition-colors duration-500">
              <item.icon size={32} className="text-gold mx-auto mb-4" />
              <h3 className="font-heading text-lg font-bold text-cream mb-2">{item.label}</h3>
              <p className="text-cream/60 text-sm font-body">{item.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  </main>
);

export default ExperiencesPage;
