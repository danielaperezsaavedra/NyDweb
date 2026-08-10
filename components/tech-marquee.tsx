const items = [
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'WordPress',
  'Python',
  'SEO técnico',
  'Rendimiento A+',
  'Diseño responsive',
  'Accesibilidad',
  'Analítica',
]

export default function TechMarquee() {
  return (
    <section aria-label="Tecnologías con las que trabajamos" className="border-y border-white/10 bg-night-950 py-6 text-bone-100">
      <div className="marquee">
        <div className="marquee-track">
          {[...items, ...items].map((item, i) => (
            <span key={i} className="flex items-center gap-6">
              <span className="font-display text-lg tracking-tight text-bone-200/80 md:text-xl">{item}</span>
              <span aria-hidden className="text-petrol-500">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
