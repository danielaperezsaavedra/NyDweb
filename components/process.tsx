const steps = [
  {
    number: '01',
    title: 'Hablamos contigo',
    description:
      'Nos reunimos para escuchar tu idea, entender tus objetivos y conocer tu negocio en profundidad.',
  },
  {
    number: '02',
    title: 'Diseñamos la propuesta',
    description:
      'Creamos un diseño personalizado adaptado a tu identidad de marca, estilo y necesidades.',
  },
  {
    number: '03',
    title: 'Desarrollamos tu web',
    description:
      'Construimos tu página con tecnologías modernas, rápida, optimizada y lista para crecer.',
  },
  {
    number: '04',
    title: 'Publicamos y te acompañamos',
    description:
      'Lanzamos tu web y seguimos a tu lado con soporte, mantenimiento y mejoras continuas.',
  },
]

export default function Process() {
  return (
    <section id="proceso" className="py-24 px-6 bg-card/40">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-xl mb-16">
          <p className="text-primary text-sm font-medium mb-3 uppercase tracking-widest">
            Cómo trabajamos
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-balance leading-tight mb-4">
            Un proceso claro y sin sorpresas
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Comunicación constante y transparente en cada etapa del proyecto para que siempre
            sepas qué está pasando.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line (desktop) */}
          <div
            aria-hidden
            className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-border"
            style={{ zIndex: 0 }}
          />

          {steps.map((step) => (
            <div key={step.number} className="relative z-10 flex flex-col">
              {/* Number badge */}
              <div className="w-14 h-14 rounded-2xl border-2 border-primary/40 bg-background flex items-center justify-center mb-5">
                <span className="font-display font-bold text-primary text-lg">{step.number}</span>
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
