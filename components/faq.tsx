'use client'

import { useState } from 'react'

const faqs = [
  {
    q: '¿Cuánto cuesta una página web?',
    a: 'Cada proyecto es diferente. El presupuesto depende del diseño, las funcionalidades y las necesidades específicas de tu negocio. Contáctanos y te haremos una propuesta personalizada sin compromiso.',
  },
  {
    q: '¿Cuánto tiempo tarda en estar lista mi web?',
    a: 'Normalmente entre una y cuatro semanas según la complejidad del proyecto. Una landing page sencilla puede estar lista en pocos días; una tienda online con múltiples secciones requiere más tiempo.',
  },
  {
    q: '¿También ofrecéis mantenimiento web?',
    a: 'Sí. Ofrecemos planes de mantenimiento que incluyen actualizaciones, seguridad, copias de seguridad y mejoras para que no tengas que preocuparte por nada técnico.',
  },
  {
    q: '¿La web se verá bien en móvil?',
    a: 'Absolutamente. Todas nuestras páginas son responsive, es decir, se adaptan perfectamente a móviles, tablets y ordenadores.',
  },
  {
    q: '¿Puedo actualizar el contenido yo mismo?',
    a: 'Sí. Si lo necesitas, configuramos un panel de administración sencillo para que puedas editar textos, imágenes y productos sin conocimientos técnicos.',
  },
  {
    q: '¿Hacéis webs para cualquier tipo de negocio?',
    a: 'Sí. Trabajamos con negocios de todo tipo: restaurantes, tiendas, despachos, autónomos, estudios y más. Adaptamos el diseño y las funcionalidades a tu sector.',
  },
]

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-card/60 transition-colors"
        aria-expanded={open}
      >
        <span className="font-medium text-foreground text-sm pr-4">{q}</span>
        <span
          className={`shrink-0 w-5 h-5 rounded-full border border-primary/40 flex items-center justify-center transition-transform ${open ? 'rotate-45' : ''}`}
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} className="w-3 h-3 text-primary">
            <path d="M8 3v10M3 8h10" />
          </svg>
        </span>
      </button>
      {open && (
        <div className="px-5 pb-5">
          <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-primary text-sm font-medium mb-3 uppercase tracking-widest">FAQ</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-balance leading-tight mb-4">
            Preguntas frecuentes
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Resolvemos las dudas más comunes. Si no encuentras lo que buscas,{' '}
            <a href="#contacto" data-analytics-source="faq" className="text-primary hover:underline">
              escríbenos directamente
            </a>
            .
          </p>
        </div>
        <div className="flex flex-col gap-3">
          {faqs.map((faq) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>
      </div>
    </section>
  )
}
