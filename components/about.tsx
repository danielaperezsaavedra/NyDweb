'use client'

import { Reveal, RevealGroup, RevealItem } from '@/components/motion'

const values = [
  'Atención cercana y personalizada',
  'Nos adaptamos a tu presupuesto',
  'Diseño moderno y profesional',
  'Comunicación clara durante todo el proyecto',
  'Formación constante en nuevas tecnologías',
  'Soporte y acompañamiento después de la entrega',
]

export default function About() {
  return (
    <section id="nosotros" className="bg-night-900 py-20 text-bone-100 md:py-28">
      <div className="container-nyd">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow flex items-center gap-3 text-bone-300"><span className="h-px w-8 bg-terra-500" />Sobre nosotros</p>
            <h2 className="mt-6 text-4xl leading-[1.12] md:text-[2.8rem]">Tecnología, creatividad y compromiso.</h2>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-bone-300">
              Somos un equipo con base en Madrid, apasionado por el desarrollo web y la transformación digital. Trabajamos con dedicación, formación continua y herramientas modernas para ofrecer resultados profesionales y personalizados.
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-bone-300">
              No creemos en las plantillas para todos. Cada proyecto se adapta a las necesidades, objetivos y presupuesto de cada cliente. Nuestro objetivo es crear soluciones digitales que transmitan confianza y representen la esencia de tu negocio.
            </p>
            <a href="#contacto" data-analytics-source="about" className="editorial-link mt-9 text-bone-100 hover:text-terra-500">
              Hablemos de tu proyecto <span aria-hidden>→</span>
            </a>
          </Reveal>

          <div className="lg:col-span-6">
            <RevealGroup className="grid gap-px bg-white/10 sm:grid-cols-2" stagger={0.07}>
              {values.map((value, i) => (
                <RevealItem key={value} className="group h-full">
                  <div className="h-full bg-night-900 p-6 transition-colors duration-300 hover:bg-night-800">
                    <p className="eyebrow text-petrol-500 transition-colors group-hover:text-petrol-100">0{i + 1}</p>
                    <p className="mt-4 text-sm leading-relaxed text-bone-100">{value}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  )
}
