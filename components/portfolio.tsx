const projects = [
  {
    title: 'Detección de Queratocono con IA',
    category: 'Inteligencia Artificial · Salud',
    description:
      'Aplicación web para la detección temprana del queratocono en menores de edad mediante Redes Neuronales Artificiales (RNA), desplegada en la infraestructura tecnológica de un hospital y diseñada para su implantación en otros centros sanitarios.',
    tags: ['Redes Neuronales', 'Next.js', 'Python', 'Despliegue hospitalario'],
    color: 'from-violet-500/20 to-blue-500/10',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6" aria-hidden>
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: 'Portal de Revistas Científicas',
    category: 'Gestión editorial · WordPress',
    description:
      'Portal web para la gestión y publicación de revistas científicas e institucionales mediante WordPress, con flujos editoriales personalizados y sistema de revisión por pares.',
    tags: ['WordPress', 'OJS', 'PHP', 'Publicación científica'],
    color: 'from-emerald-500/20 to-teal-500/10',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6" aria-hidden>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        <line x1="8" y1="7" x2="16" y2="7" />
        <line x1="8" y1="11" x2="16" y2="11" />
        <line x1="8" y1="15" x2="12" y2="15" />
      </svg>
    ),
  },
  {
    title: 'Gestión de Salas de Videoconferencia',
    category: 'Productividad · Universidad',
    description:
      'Aplicación web para la gestión y reserva de salas de videoconferencia universitarias, optimizando la planificación y administración de los recursos tecnológicos del centro.',
    tags: ['React', 'Node.js', 'Reservas', 'Infraestructura universitaria'],
    color: 'from-blue-500/20 to-indigo-500/10',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6" aria-hidden>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
        <path d="M15 9l-3 3-3-3" />
      </svg>
    ),
  },
]

export default function Portfolio() {
  return (
    <section id="proyectos" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-xl mb-16">
          <p className="text-primary text-sm font-medium mb-3 uppercase tracking-widest">
            Proyectos
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-balance leading-tight mb-4">
            Algunos de nuestros trabajos
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Cada proyecto es diferente porque cada cliente tiene una identidad única. Aquí van algunos ejemplos de lo que hemos construido.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group rounded-2xl border border-border bg-card overflow-hidden card-hover flex flex-col"
            >
              {/* Visual header */}
              <div className={`relative h-40 bg-gradient-to-br ${project.color} flex items-center justify-center border-b border-border`}>
                <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary">
                  {project.icon}
                </div>
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-background/80 backdrop-blur-sm text-xs font-medium text-foreground border border-border">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-display font-semibold text-lg text-foreground mb-2 leading-snug">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
