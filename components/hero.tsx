'use client'

import { ArrowRight } from 'lucide-react'
import { motion, CountUp, Magnetic } from '@/components/motion'

const EASE = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const stats: [string, string][] = [
    ['100%', 'Responsive & mobile first'],
    ['A+', 'Rendimiento como prioridad'],
    ['1–4 sem.', 'Tiempo de entrega habitual'],
    ['24/7', 'Soporte y mantenimiento'],
  ]

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  }
  const item = {
    hidden: { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
  }

  return (
    <section className="relative overflow-hidden bg-night-900 pt-36 pb-20 text-bone-100 md:pt-44 md:pb-28">
      {/* Animated aurora background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="aurora absolute -right-24 -top-24 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(47,111,228,.35),transparent_60%)] blur-3xl" />
        <div className="aurora-slow absolute -left-32 top-1/3 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(110,160,255,.22),transparent_60%)] blur-3xl" />
        <div className="aurora absolute bottom-0 left-1/2 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(91,143,245,.18),transparent_60%)] blur-3xl" />
      </div>
      <div aria-hidden className="blue-grid pointer-events-none absolute inset-0 opacity-[0.5]" />

      <div className="container-nyd relative">
        <motion.div className="max-w-5xl" variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="eyebrow flex items-center gap-3 text-bone-300">
            <motion.span
              className="h-px w-8 bg-petrol-500"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
              style={{ originX: 0 }}
            />
            NyDweb · Diseño · Desarrollo · Estrategia digital
          </motion.p>

          <motion.h1 variants={item} className="mt-8 max-w-5xl text-5xl leading-[1.04] md:text-7xl lg:text-[5.4rem]">
            Webs que hacen que{' '}
            <span className="relative inline-block italic text-petrol-100">
              quieran una igual.
              <motion.span
                aria-hidden
                className="absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-gradient-to-r from-petrol-500 to-terra-500"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.75 }}
              />
            </span>
          </motion.h1>

          <motion.p variants={item} className="mt-8 max-w-2xl text-lg leading-relaxed text-bone-300 md:text-xl">
            Creamos experiencias digitales modernas, rápidas y adaptadas a tu negocio. Nos adaptamos a tus necesidades y presupuesto para que tu presencia online marque la diferencia.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Magnetic>
              <a
                href="#contacto"
                data-analytics-source="hero"
                className="group inline-flex items-center justify-center gap-2 bg-petrol-600 px-7 py-4 text-xs font-bold uppercase tracking-[.14em] text-bone-50 transition-colors hover:bg-petrol-700"
              >
                Solicitar presupuesto{' '}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <a
                href="#proyectos"
                className="group inline-flex items-center justify-center gap-2 border border-bone-100/35 px-7 py-4 text-xs font-bold uppercase tracking-[.14em] text-bone-100 transition-colors hover:border-bone-100 hover:bg-bone-100 hover:text-night-900"
              >
                Ver proyectos{' '}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-20 grid border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        >
          {stats.map(([value, label]) => (
            <motion.div
              key={label}
              variants={item}
              className="border-b border-white/10 py-5 sm:px-5 sm:first:pl-0 lg:border-b-0 lg:border-r lg:py-0 lg:first:pl-0 lg:last:border-r-0"
            >
              <CountUp value={value} className="font-display text-3xl text-petrol-500" />
              <p className="mt-2 text-xs leading-relaxed text-bone-300">{label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
