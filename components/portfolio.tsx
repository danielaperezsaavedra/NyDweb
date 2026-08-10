'use client'

import { Eye, BookOpen, Video } from 'lucide-react'
import { motion, Reveal, RevealGroup, RevealItem } from '@/components/motion'

const projects = [
  { title: 'Detección de Queratocono con IA', category: 'Inteligencia Artificial · Salud', description: 'Aplicación web para la detección temprana del queratocono en menores de edad mediante Redes Neuronales Artificiales (RNA), desplegada en la infraestructura tecnológica de un hospital y diseñada para su implantación en otros centros sanitarios.', tags: ['Redes Neuronales', 'Next.js', 'Python', 'Despliegue hospitalario'], icon: Eye },
  { title: 'Portal de Revistas Científicas', category: 'Gestión editorial · WordPress', description: 'Portal web para la gestión y publicación de revistas científicas e institucionales mediante WordPress, con flujos editoriales personalizados y sistema de revisión por pares.', tags: ['WordPress', 'OJS', 'PHP', 'Publicación científica'], icon: BookOpen },
  { title: 'Gestión de Salas de Videoconferencia', category: 'Productividad · Universidad', description: 'Aplicación web para la gestión y reserva de salas de videoconferencia universitarias, optimizando la planificación y administración de los recursos tecnológicos del centro.', tags: ['React', 'Node.js', 'Reservas', 'Infraestructura universitaria'], icon: Video },
]

export default function Portfolio() {
  return (
    <section id="proyectos" className="bg-bone-100 py-20 md:py-28">
      <div className="container-nyd">
        <Reveal as="header" className="max-w-3xl">
          <p className="eyebrow flex items-center gap-3 text-petrol-600"><span className="h-px w-8 bg-current/50" />Experiencia en acción</p>
          <h2 className="mt-5 text-4xl leading-[1.12] md:text-[2.7rem]">Algunos de nuestros trabajos</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-700">
            Cada proyecto es diferente porque cada cliente tiene una identidad única. Aquí van algunos ejemplos de lo que hemos construido.
          </p>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-px border border-bone-300 bg-bone-300 lg:grid-cols-3" stagger={0.12}>
          {projects.map(({ title, category, description, tags, icon: Icon }, i) => (
            <RevealItem key={title} className="h-full">
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className="group flex h-full flex-col bg-bone-100 p-7 transition-colors hover:bg-bone-50 md:p-9"
              >
                <div className="flex items-center justify-between border-b border-bone-300 pb-6">
                  <span className="flex h-12 w-12 items-center justify-center bg-night-900 text-petrol-500 transition-all duration-300 group-hover:bg-petrol-600 group-hover:text-bone-50">
                    <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.4} />
                  </span>
                  <span className="eyebrow text-terra-600">Caso 0{i + 1}</span>
                </div>
                <p className="mt-7 text-xs font-bold uppercase tracking-[.1em] text-petrol-600">{category}</p>
                <h3 className="mt-3 text-2xl leading-snug">{title}</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-700">{description}</p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {tags.map((tag) => <span key={tag} className="border border-bone-300 px-2.5 py-1 text-[.65rem] font-bold uppercase tracking-[.08em] text-ink-500 transition-colors group-hover:border-petrol-500/40">{tag}</span>)}
                </div>
              </motion.article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
