export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background glow */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.68 0.22 275 / 18%) 0%, transparent 70%)',
        }}
      />
      {/* Subtle grid */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(oklch(0.96 0.005 265) 1px, transparent 1px), linear-gradient(90deg, oklch(0.96 0.005 265) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Diseño web · Desarrollo · Marketing digital
        </div>

        {/* Headline */}
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.1] text-balance mb-6">
          Webs que hacen que{' '}
          <span className="text-gradient">quieran una igual.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10">
          Creamos experiencias digitales modernas, rápidas y adaptadas a tu negocio. Nos adaptamos
          a tus necesidades y presupuesto para que tu presencia online marque la diferencia.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contacto"
            data-analytics-source="hero"
            className="px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity glow-primary"
          >
            Solicitar presupuesto
          </a>
          <a
            href="#proyectos"
            className="px-8 py-3.5 rounded-xl border border-border text-foreground font-semibold text-sm hover:border-primary/50 hover:bg-primary/5 transition-all"
          >
            Ver proyectos
          </a>
        </div>

        {/* Stats row */}
        <div className="mt-20 flex flex-wrap items-center justify-center gap-10 border-t border-border pt-10">
          {[
            { value: '100%', label: 'Responsive & mobile first' },
            { value: 'A+', label: 'Velocidad y rendimiento' },
            { value: '1–4 sem.', label: 'Tiempo de entrega' },
            { value: '24/7', label: 'Soporte y mantenimiento' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-2xl font-bold text-primary">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
