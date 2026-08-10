'use client'

import { Reveal, RevealGroup, RevealItem } from '@/components/motion'

const steps = [
  ['01', 'Hablamos contigo', 'Nos reunimos para escuchar tu idea, entender tus objetivos y conocer tu negocio en profundidad.'],
  ['02', 'Diseñamos la propuesta', 'Creamos un diseño personalizado adaptado a tu identidad de marca, estilo y necesidades.'],
  ['03', 'Desarrollamos tu web', 'Construimos tu página con tecnologías modernas, rápida, optimizada y lista para crecer.'],
  ['04', 'Publicamos y te acompañamos', 'Lanzamos tu web y seguimos a tu lado con soporte, mantenimiento y mejoras continuas.'],
]

export default function Process() {
  return (
    <section id="proceso" className="bg-bone-50 py-20 md:py-28">
      <div className="container-nyd">
        <Reveal as="header" className="max-w-3xl">
          <p className="eyebrow flex items-center gap-3 text-terra-600"><span className="h-px w-8 bg-current/50" />Cómo trabajamos</p>
          <h2 className="mt-5 text-4xl leading-[1.12] md:text-[2.7rem]">Un proceso claro y sin sorpresas</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-700">
            Comunicación constante y transparente en cada etapa del proyecto para que siempre sepas qué está pasando.
          </p>
        </Reveal>

        <RevealGroup className="mt-14 grid border-t border-bone-300 sm:grid-cols-2 lg:grid-cols-4" stagger={0.12}>
          {steps.map(([number, title, description]) => (
            <RevealItem key={number} className="h-full">
              <article className="group h-full border-b border-bone-300 p-7 transition-colors duration-300 hover:bg-bone-100 lg:border-b-0 lg:border-r lg:p-8 lg:last:border-r-0">
                <p className="font-display text-5xl leading-none text-bone-300 transition-colors duration-300 group-hover:text-petrol-500">{number}</p>
                <h3 className="mt-6 text-2xl leading-snug">{title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-700">{description}</p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
