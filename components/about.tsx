const values = [
  { label: 'Atención cercana y personalizada', icon: '→' },
  { label: 'Nos adaptamos a tu presupuesto', icon: '→' },
  { label: 'Diseño moderno y profesional', icon: '→' },
  { label: 'Comunicación clara durante todo el proyecto', icon: '→' },
  { label: 'Formación constante en nuevas tecnologías', icon: '→' },
  { label: 'Soporte y acompañamiento después de la entrega', icon: '→' },
]

export default function About() {
  return (
    <section id="nosotros" className="py-24 px-6 bg-card/40">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: text */}
        <div>
          <p className="text-primary text-sm font-medium mb-3 uppercase tracking-widest">
            Sobre nosotros
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-balance leading-tight mb-6">
            Tecnología, creatividad y compromiso.
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Somos un equipo con base en Madrid, apasionado por el desarrollo web y la transformación digital. Trabajamos con dedicación, formación continua y herramientas modernas para ofrecer resultados profesionales y personalizados.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            No creemos en las plantillas para todos. Cada proyecto se adapta a las necesidades, objetivos y presupuesto de cada cliente. Nuestro objetivo es crear soluciones digitales que transmitan confianza y representen la esencia de tu negocio.
          </p>

          <a
            href="#contacto"
            data-analytics-source="about"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            Hablemos de tu proyecto
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>

        {/* Right: values */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {values.map((v) => (
            <div
              key={v.label}
              className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card"
            >
              <span className="mt-0.5 text-primary font-bold text-base shrink-0">{v.icon}</span>
              <span className="text-sm text-foreground leading-relaxed">{v.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
