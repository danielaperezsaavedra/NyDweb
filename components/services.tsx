'use client'

import { Globe2, Code2, ShoppingBag, Wrench, LineChart, Lightbulb } from 'lucide-react'
import { motion, Reveal, RevealGroup, RevealItem } from '@/components/motion'

const services = [
  { icon: Globe2, title: 'Diseño Web', description: 'Páginas modernas, atractivas y completamente adaptadas a móviles, tablets y ordenadores.' },
  { icon: Code2, title: 'Desarrollo Web', description: 'Sitios rápidos, seguros y escalables construidos con tecnologías modernas y mejores prácticas.' },
  { icon: ShoppingBag, title: 'Tiendas Online', description: 'Comercios electrónicos profesionales para vender tus productos o servicios en internet.' },
  { icon: Wrench, title: 'Mantenimiento Web', description: 'Actualizaciones, seguridad, copias de seguridad y soporte técnico continuo para tu sitio.' },
  { icon: LineChart, title: 'Marketing Digital', description: 'Mejoramos tu presencia online, SEO y estrategia digital para atraer más clientes.' },
  { icon: Lightbulb, title: 'Asesoramiento Digital', description: 'Si no sabes por dónde empezar, te guiamos para encontrar la mejor solución para tu negocio.' },
]

export default function Services() {
  return (
    <section id="servicios" className="bg-bone-50 py-20 md:py-28">
      <div className="container-nyd">
        <Reveal as="header" className="max-w-3xl">
          <p className="eyebrow flex items-center gap-3 text-petrol-600"><span className="h-px w-8 bg-current/50" />Servicios</p>
          <h2 className="mt-5 text-4xl leading-[1.12] md:text-[2.7rem]">Todo lo que necesitas para crecer online</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-700">
            Desde el diseño hasta la estrategia digital, cubrimos cada aspecto de tu presencia en internet con un servicio cercano y personalizado.
          </p>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-px overflow-hidden border border-bone-200 bg-bone-200 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description }, i) => (
            <RevealItem key={title}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group h-full bg-bone-50 p-8 transition-colors duration-300 hover:bg-bone-100 md:p-9"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center bg-petrol-100 text-petrol-700 transition-all duration-300 group-hover:bg-petrol-600 group-hover:text-bone-50">
                    <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
                  </span>
                  <span className="eyebrow text-terra-600">0{i + 1}</span>
                </div>
                <h3 className="mt-7 text-2xl leading-snug">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">{description}</p>
              </motion.article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
