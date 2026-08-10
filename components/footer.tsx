import { MapPin } from 'lucide-react'

const navLinks = [
  ['#servicios','Servicios'],['#nosotros','Nosotros'],['#proyectos','Proyectos'],['#proceso','Proceso'],['#contacto','Contacto']
]

export default function Footer() {
  return (
    <footer className="bg-night-950 pt-16 pb-8 text-bone-300 md:pt-20">
      <div className="container-nyd">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center bg-petrol-600 text-sm font-black text-bone-50">N</span>
              <span className="font-display text-2xl text-bone-100">NyD<span className="text-petrol-500">web</span></span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">Diseño web · Desarrollo web · Aplicaciones a medida. Soluciones digitales con criterio, desde Madrid.</p>
            <p className="mt-4 flex items-center gap-2 text-xs"><MapPin className="h-3.5 w-3.5 text-terra-500"/> Madrid, España</p>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow text-petrol-500">Navegación</p>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map(([href,label])=><li key={href}><a href={href} className="hover:text-bone-100">{label}</a></li>)}
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="eyebrow text-petrol-500">¿Tienes un proyecto?</p>
            <p className="mt-5 font-display text-2xl text-bone-100">Hablemos de lo que necesitas.</p>
            <a href="mailto:hola@nydweb.es" className="editorial-link mt-6 text-bone-100 hover:text-terra-500">hola@nydweb.es →</a>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} NyDweb. Todos los derechos reservados.</p>
          <p>Diseño & desarrollo web · Madrid</p>
        </div>
      </div>
    </footer>
  )
}
