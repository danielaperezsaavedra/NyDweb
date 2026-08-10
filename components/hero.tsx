import { ArrowRight } from 'lucide-react'

export default function Hero() {
  const stats = [
    ['100%', 'Responsive & mobile first'],
    ['A+', 'Rendimiento como prioridad'],
    ['1–4 sem.', 'Tiempo de entrega habitual'],
    ['24/7', 'Soporte y mantenimiento'],
  ]

  return (
    <section className="relative overflow-hidden bg-night-900 pt-36 pb-20 text-bone-100 md:pt-44 md:pb-28">
      <div aria-hidden className="absolute right-0 top-0 hidden h-full w-[38%] bg-[radial-gradient(circle_at_80%_35%,rgba(61,129,126,.22),transparent_48%),linear-gradient(180deg,rgba(36,92,91,.16),transparent)] lg:block" />
      <div aria-hidden className="absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-terra-500/10 blur-3xl" />
      <div className="container-nyd relative">
        <div className="max-w-5xl">
          <p className="eyebrow flex items-center gap-3 text-bone-300">
            <span className="h-px w-8 bg-petrol-500" />
            NyDweb · Diseño · Desarrollo · Estrategia digital
          </p>
          <h1 className="mt-8 max-w-5xl text-5xl leading-[1.04] md:text-7xl lg:text-[5.4rem]">
            Webs que hacen que <span className="italic text-petrol-100">quieran una igual.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-bone-300 md:text-xl">
            Creamos experiencias digitales modernas, rápidas y adaptadas a tu negocio. Nos adaptamos a tus necesidades y presupuesto para que tu presencia online marque la diferencia.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#contacto" data-analytics-source="hero"
              className="inline-flex items-center justify-center gap-2 bg-petrol-600 px-7 py-4 text-xs font-bold uppercase tracking-[.14em] text-bone-50 transition-colors hover:bg-petrol-700">
              Solicitar presupuesto <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a href="#proyectos" className="inline-flex items-center justify-center gap-2 border border-bone-100/35 px-7 py-4 text-xs font-bold uppercase tracking-[.14em] text-bone-100 transition-colors hover:border-bone-100 hover:bg-bone-100 hover:text-night-900">
              Ver proyectos <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-20 grid border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([value,label]) => (
            <div key={label} className="border-b border-white/10 py-5 sm:px-5 sm:first:pl-0 lg:border-b-0 lg:border-r lg:py-0 lg:first:pl-0 lg:last:border-r-0">
              <p className="font-display text-3xl text-petrol-500">{value}</p>
              <p className="mt-2 text-xs leading-relaxed text-bone-300">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
