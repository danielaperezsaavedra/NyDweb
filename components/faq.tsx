'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import { motion, Reveal } from '@/components/motion'

const faqs = [
  ['¿Cuánto cuesta una página web?', 'Cada proyecto es diferente. El presupuesto depende del diseño, las funcionalidades y las necesidades específicas de tu negocio. Contáctanos y te haremos una propuesta personalizada sin compromiso.'],
  ['¿Cuánto tiempo tarda en estar lista mi web?', 'Normalmente entre una y cuatro semanas según la complejidad del proyecto. Una landing page sencilla puede estar lista en pocos días; una tienda online con múltiples secciones requiere más tiempo.'],
  ['¿También ofrecéis mantenimiento web?', 'Sí. Ofrecemos planes de mantenimiento que incluyen actualizaciones, seguridad, copias de seguridad y mejoras para que no tengas que preocuparte por nada técnico.'],
  ['¿La web se verá bien en móvil?', 'Absolutamente. Todas nuestras páginas son responsive, es decir, se adaptan perfectamente a móviles, tablets y ordenadores.'],
  ['¿Puedo actualizar el contenido yo mismo?', 'Sí. Si lo necesitas, configuramos un panel de administración sencillo para que puedas editar textos, imágenes y productos sin conocimientos técnicos.'],
  ['¿Hacéis webs para cualquier tipo de negocio?', 'Sí. Trabajamos con negocios de todo tipo: restaurantes, tiendas, despachos, autónomos, estudios y más. Adaptamos el diseño y las funcionalidades a tu sector.'],
]

export default function FAQ() {
  return (
    <section id="faq" className="bg-bone-100 py-20 md:py-28">
      <div className="container-nyd max-w-5xl">
        <Reveal as="header" className="max-w-3xl">
          <p className="eyebrow flex items-center gap-3 text-petrol-600"><span className="h-px w-8 bg-current/50" />Preguntas frecuentes</p>
          <h2 className="mt-5 text-4xl leading-[1.12] md:text-[2.7rem]">Lo que normalmente quieres saber antes de empezar</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-700">Si no encuentras lo que buscas, <a href="#contacto" data-analytics-source="faq" className="border-b border-terra-500 text-night-900 hover:text-petrol-600">escríbenos directamente</a>.</p>
        </Reveal>
        <div className="mt-12 border-t border-bone-300">
          {faqs.map(([q, a]) => <FAQItem key={q} q={q} a={a} />)}
        </div>
      </div>
    </section>
  )
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-bone-300">
      <button onClick={() => setOpen((v) => !v)} aria-expanded={open} className="group flex w-full items-center justify-between gap-6 py-6 text-left">
        <span className="font-display text-xl text-night-900 transition-colors group-hover:text-petrol-600 md:text-2xl">{q}</span>
        <span className={`flex h-8 w-8 shrink-0 items-center justify-center border border-bone-300 text-petrol-600 transition-transform duration-300 ${open ? 'rotate-45 border-petrol-600' : ''}`}>
          <Plus className="h-4 w-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="max-w-3xl pb-7 pr-12 text-sm leading-relaxed text-ink-700">{a}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
