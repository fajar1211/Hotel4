const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  size: 2 + Math.random() * 4,
  delay: Math.random() * 8,
  duration: 6 + Math.random() * 8,
}));

const ParticleOverlay = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
    {particles.map((p) => (
      <div
        key={p.id}
        className="absolute rounded-full float-particle"
        style={{
          left: p.left,
          top: p.top,
          width: p.size,
          height: p.size,
          background: `radial-gradient(circle, hsl(var(--gold) / 0.6), transparent)`,
          animationDelay: `${p.delay}s`,
          animationDuration: `${p.duration}s`,
        }}
      />
    ))}
  </div>
);

export default ParticleOverlay;
